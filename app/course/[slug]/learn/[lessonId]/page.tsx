import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { LessonPlayer } from "./LessonPlayer";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
}) {
  const { slug, lessonId } = await params;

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

  const lesson = course.modules
    .flatMap((m) => m.lessons.map((l) => ({ ...l, moduleTitle: m.title })))
    .find((l) => l.id === lessonId);
  if (!lesson) notFound();

  const { userId } = await auth();
  if (!userId) redirect(`/login?redirect_url=${encodeURIComponent(`/course/${slug}/learn/${lessonId}`)}`);

  const enrollment = await db.enrollment.findUnique({
    where: { userId_courseId: { userId, courseId: course.id } },
    include: { progress: true },
  });

  if (!enrollment && !lesson.isPreview) {
    redirect(`/course/${slug}`);
  }

  const flatLessons = course.modules.flatMap((m) => m.lessons);
  const idx = flatLessons.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? flatLessons[idx - 1] : null;
  const next = idx < flatLessons.length - 1 ? flatLessons[idx + 1] : null;

  const progressMap = new Map(
    (enrollment?.progress ?? []).map((p) => [p.lessonId, p]),
  );
  const initialPositionSec = progressMap.get(lesson.id)?.positionSec ?? 0;

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="text-sm text-muted-foreground mb-4">
        <Link href="/course" className="hover:text-primary">Courses</Link>
        <span className="mx-2">/</span>
        <Link href={`/course/${course.slug}`} className="hover:text-primary">
          {course.title}
        </Link>
        <span className="mx-2">/</span>
        <span>{lesson.title}</span>
      </div>

      <div className="grid lg:grid-cols-[1fr_18rem] gap-6">
        <main>
          {lesson.hlsMasterKey ? (
            <LessonPlayer
              lessonId={lesson.id}
              videoKey={lesson.hlsMasterKey}
              initialPositionSec={initialPositionSec}
            />
          ) : (
            <div className="aspect-video bg-muted border rounded-lg flex items-center justify-center text-sm text-muted-foreground">
              This lesson&apos;s video is being processed.
            </div>
          )}

          <div className="mt-5">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">
              {lesson.moduleTitle}
            </div>
            <h1 className="text-2xl font-bold mt-1">{lesson.title}</h1>
          </div>

          <div className="mt-6 flex items-center justify-between border-t pt-4">
            {prev ? (
              <Link
                href={`/course/${course.slug}/learn/${prev.id}`}
                className="text-sm text-muted-foreground hover:text-primary"
              >
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/course/${course.slug}/learn/${next.id}`}
                className="text-sm font-medium text-primary hover:underline"
              >
                {next.title} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        </main>

        <aside className="bg-card border rounded-xl overflow-hidden h-fit sticky top-24">
          <div className="px-4 py-3 border-b bg-muted/40">
            <div className="font-semibold">{course.title}</div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {flatLessons.length} lesson{flatLessons.length === 1 ? "" : "s"}
            </div>
          </div>
          <div className="max-h-[32rem] overflow-y-auto">
            {course.modules.map((mod) => (
              <div key={mod.id}>
                <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground bg-muted/20 border-t">
                  {mod.title}
                </div>
                <ul>
                  {mod.lessons.map((l) => {
                    const isActive = l.id === lesson.id;
                    const completed = progressMap.get(l.id)?.completed;
                    return (
                      <li key={l.id}>
                        <Link
                          href={`/course/${course.slug}/learn/${l.id}`}
                          className={
                            "flex items-center gap-2 px-4 py-2 text-sm border-t " +
                            (isActive
                              ? "bg-primary/10 text-primary font-medium"
                              : "hover:bg-muted/40")
                          }
                        >
                          <span
                            className={
                              "w-4 h-4 rounded-full border flex items-center justify-center text-[10px] shrink-0 " +
                              (completed
                                ? "bg-accent border-accent text-white"
                                : isActive
                                ? "border-primary text-primary"
                                : "border-muted-foreground/40 text-muted-foreground")
                            }
                          >
                            {completed ? "✓" : l.order}
                          </span>
                          <span className="flex-1 truncate">{l.title}</span>
                          {l.isPreview && !enrollment && (
                            <span className="text-[10px] text-primary">Preview</span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
