"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";
import { putObject, deleteObject } from "@/lib/r2";
import { randomUUID } from "node:crypto";

export async function createCategory(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const parentId = String(formData.get("parentId") ?? "").trim() || null;
  const imageFile = formData.get("image") as File | null;

  if (!name) throw new Error("Name required");
  const slug = slugInput ? slugify(slugInput) : slugify(name);

  let imageKey: string | null = null;
  if (imageFile && imageFile.size > 0) {
    const ext = imageFile.name.split(".").pop() ?? "jpg";
    imageKey = `categories/${randomUUID()}.${ext}`;
    const bytes = Buffer.from(await imageFile.arrayBuffer());
    await putObject(imageKey, bytes, imageFile.type || "image/jpeg");
  }

  await db.category.create({
    data: { name, slug, parentId, imageKey },
  });

  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  redirect("/admin/categories");
}

export async function updateCategory(id: string, formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const parentId = String(formData.get("parentId") ?? "").trim() || null;
  const imageFile = formData.get("image") as File | null;

  if (!name) throw new Error("Name required");
  const slug = slugInput ? slugify(slugInput) : slugify(name);

  const existing = await db.category.findUnique({ where: { id } });
  if (!existing) throw new Error("Category not found");

  let imageKey = existing.imageKey;
  if (imageFile && imageFile.size > 0) {
    const ext = imageFile.name.split(".").pop() ?? "jpg";
    const newKey = `categories/${randomUUID()}.${ext}`;
    const bytes = Buffer.from(await imageFile.arrayBuffer());
    await putObject(newKey, bytes, imageFile.type || "image/jpeg");
    if (existing.imageKey) {
      await deleteObject(existing.imageKey).catch(() => {});
    }
    imageKey = newKey;
  }

  await db.category.update({
    where: { id },
    data: { name, slug, parentId: parentId === id ? null : parentId, imageKey },
  });

  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  redirect("/admin/categories");
}

export async function deleteCategory(id: string) {
  await requireAdmin();
  const existing = await db.category.findUnique({ where: { id } });
  if (!existing) return;

  const productCount = await db.product.count({ where: { categoryId: id } });
  if (productCount > 0) {
    throw new Error(`Cannot delete: ${productCount} product(s) in this category`);
  }

  await db.category.delete({ where: { id } });
  if (existing.imageKey) await deleteObject(existing.imageKey).catch(() => {});

  revalidatePath("/admin/categories");
  revalidatePath("/shop");
}
