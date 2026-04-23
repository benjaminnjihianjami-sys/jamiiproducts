import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function LearnRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await requireUser();
  const course = await db.course.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" } } },
      },
    },
  });
  if (!course) notFound();

  const enrollment = await db.enrollment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId: course.id } },
    include: {
      progress: {
        orderBy: { updatedAt: "desc" },
        take: 1,
      },
    },
  });
  if (!enrollment) redirect(`/course/${slug}`);

  // Resume at most-recently-watched lesson, else first lesson.
  const resumeLessonId = enrollment.progress[0]?.lessonId;
  const firstLesson = course.modules.flatMap((m) => m.lessons)[0];
  const target = resumeLessonId ?? firstLesson?.id;
  if (!target) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">
          This course has no lessons yet. Please check back soon.
        </p>
      </div>
    );
  }
  redirect(`/course/${slug}/learn/${target}`);
}
