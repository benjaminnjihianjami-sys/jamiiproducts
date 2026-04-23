"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { randomUUID } from "node:crypto";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";
import { putObject, deleteObject } from "@/lib/r2";

async function uploadThumb(file: File | null): Promise<string | null> {
  if (!file || file.size === 0) return null;
  const ext = file.name.split(".").pop() ?? "jpg";
  const key = `courses/${randomUUID()}.${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await putObject(key, bytes, file.type || "image/jpeg");
  return key;
}

export async function createCourse(formData: FormData) {
  await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priceKES = Number(formData.get("priceKES") ?? 0);
  const isPublished = formData.get("isPublished") === "on";
  const thumbFile = formData.get("thumbnail");
  const thumb = thumbFile instanceof File ? thumbFile : null;

  if (!title) throw new Error("Title required");
  if (!Number.isFinite(priceKES) || priceKES < 0) throw new Error("Invalid price");

  const slug = slugInput ? slugify(slugInput) : slugify(title);
  const thumbnailKey = await uploadThumb(thumb);

  const course = await db.course.create({
    data: {
      title,
      slug,
      description,
      priceKES: Math.round(priceKES),
      isPublished,
      thumbnailKey,
    },
  });

  revalidatePath("/admin/courses");
  revalidatePath("/course");
  redirect(`/admin/courses/${course.id}`);
}

export async function updateCourse(id: string, formData: FormData) {
  await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priceKES = Number(formData.get("priceKES") ?? 0);
  const isPublished = formData.get("isPublished") === "on";
  const keepThumb = formData.get("keepThumb") === "on";
  const thumbFile = formData.get("thumbnail");
  const thumb = thumbFile instanceof File ? thumbFile : null;

  const existing = await db.course.findUnique({ where: { id } });
  if (!existing) throw new Error("Course not found");

  const slug = slugInput ? slugify(slugInput) : slugify(title);

  let thumbnailKey = existing.thumbnailKey;
  if (thumb && thumb.size > 0) {
    thumbnailKey = await uploadThumb(thumb);
    if (existing.thumbnailKey) await deleteObject(existing.thumbnailKey).catch(() => {});
  } else if (!keepThumb && existing.thumbnailKey) {
    await deleteObject(existing.thumbnailKey).catch(() => {});
    thumbnailKey = null;
  }

  await db.course.update({
    where: { id },
    data: {
      title,
      slug,
      description,
      priceKES: Math.round(priceKES),
      isPublished,
      thumbnailKey,
    },
  });

  revalidatePath("/admin/courses");
  revalidatePath(`/admin/courses/${id}`);
  revalidatePath("/course");
  revalidatePath(`/course/${slug}`);
  redirect(`/admin/courses/${id}`);
}

export async function deleteCourse(id: string) {
  await requireAdmin();
  const existing = await db.course.findUnique({
    where: { id },
    include: { enrollments: { take: 1 } },
  });
  if (!existing) return;
  if (existing.enrollments.length > 0) {
    throw new Error("Cannot delete a course with enrollments.");
  }

  await db.course.delete({ where: { id } });
  if (existing.thumbnailKey) await deleteObject(existing.thumbnailKey).catch(() => {});

  revalidatePath("/admin/courses");
  revalidatePath("/course");
  redirect("/admin/courses");
}

// ─── Modules ────────────────────────────────────────────────────────────────

export async function createModule(courseId: string, formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Module title required");

  const max = await db.module.findFirst({
    where: { courseId },
    orderBy: { order: "desc" },
    select: { order: true },
  });
  await db.module.create({
    data: { courseId, title, order: (max?.order ?? 0) + 1 },
  });
  revalidatePath(`/admin/courses/${courseId}`);
}

export async function updateModule(moduleId: string, formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Module title required");
  const m = await db.module.update({ where: { id: moduleId }, data: { title } });
  revalidatePath(`/admin/courses/${m.courseId}`);
}

export async function deleteModule(moduleId: string) {
  await requireAdmin();
  const m = await db.module.findUnique({ where: { id: moduleId } });
  if (!m) return;
  await db.module.delete({ where: { id: moduleId } });
  revalidatePath(`/admin/courses/${m.courseId}`);
}

// ─── Lessons ────────────────────────────────────────────────────────────────

export async function createLesson(moduleId: string, formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  const hlsMasterKey = String(formData.get("hlsMasterKey") ?? "").trim() || null;
  const durationSec = Number(formData.get("durationSec") ?? 0);
  const isPreview = formData.get("isPreview") === "on";
  if (!title) throw new Error("Lesson title required");

  const mod = await db.module.findUnique({ where: { id: moduleId } });
  if (!mod) throw new Error("Module not found");

  const max = await db.lesson.findFirst({
    where: { moduleId },
    orderBy: { order: "desc" },
    select: { order: true },
  });
  await db.lesson.create({
    data: {
      moduleId,
      title,
      order: (max?.order ?? 0) + 1,
      hlsMasterKey,
      durationSec: Number.isFinite(durationSec) && durationSec > 0 ? Math.round(durationSec) : null,
      isPreview,
      status: hlsMasterKey ? "READY" : "PROCESSING",
    },
  });
  revalidatePath(`/admin/courses/${mod.courseId}`);
}

export async function updateLesson(lessonId: string, formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  const hlsMasterKey = String(formData.get("hlsMasterKey") ?? "").trim() || null;
  const durationSec = Number(formData.get("durationSec") ?? 0);
  const isPreview = formData.get("isPreview") === "on";

  const lesson = await db.lesson.findUnique({
    where: { id: lessonId },
    include: { module: true },
  });
  if (!lesson) throw new Error("Lesson not found");

  await db.lesson.update({
    where: { id: lessonId },
    data: {
      title,
      hlsMasterKey,
      durationSec: Number.isFinite(durationSec) && durationSec > 0 ? Math.round(durationSec) : null,
      isPreview,
      status: hlsMasterKey ? "READY" : "PROCESSING",
    },
  });
  revalidatePath(`/admin/courses/${lesson.module.courseId}`);
}

export async function deleteLesson(lessonId: string) {
  await requireAdmin();
  const lesson = await db.lesson.findUnique({
    where: { id: lessonId },
    include: { module: true },
  });
  if (!lesson) return;
  await db.lesson.delete({ where: { id: lessonId } });
  revalidatePath(`/admin/courses/${lesson.module.courseId}`);
}
