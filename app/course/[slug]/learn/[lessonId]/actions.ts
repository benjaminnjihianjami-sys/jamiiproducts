"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export async function saveProgressAction(
  lessonId: string,
  positionSec: number,
  durationSec: number,
) {
  const { userId } = await auth();
  if (!userId) return { ok: false };

  const lesson = await db.lesson.findUnique({
    where: { id: lessonId },
    include: { module: true },
  });
  if (!lesson) return { ok: false };

  const enrollment = await db.enrollment.findUnique({
    where: {
      userId_courseId: { userId, courseId: lesson.module.courseId },
    },
  });
  if (!enrollment) return { ok: false };

  const completed = durationSec > 0 && positionSec >= durationSec - 5;

  await db.lessonProgress.upsert({
    where: {
      enrollmentId_lessonId: {
        enrollmentId: enrollment.id,
        lessonId,
      },
    },
    update: {
      positionSec: Math.max(0, Math.round(positionSec)),
      completed,
    },
    create: {
      enrollmentId: enrollment.id,
      lessonId,
      positionSec: Math.max(0, Math.round(positionSec)),
      completed,
    },
  });

  return { ok: true };
}
