import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { getSignedGetUrl } from "@/lib/r2";

// Returns a short-lived signed GET URL for a video key, gated by enrollment.
// The key must match a Lesson.hlsMasterKey in the DB; otherwise 403.
// Preview lessons are accessible without enrollment.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const key = url.searchParams.get("key");
  if (!key) return NextResponse.json({ error: "missing key" }, { status: 400 });

  const lesson = await db.lesson.findFirst({
    where: { hlsMasterKey: key },
    include: { module: { include: { course: true } } },
  });
  if (!lesson) return NextResponse.json({ error: "not found" }, { status: 404 });

  if (!lesson.isPreview) {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    const enrollment = await db.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: lesson.module.courseId,
        },
      },
    });
    if (!enrollment) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const signed = await getSignedGetUrl(key, 60 * 15);
  return NextResponse.json({ url: signed });
}
