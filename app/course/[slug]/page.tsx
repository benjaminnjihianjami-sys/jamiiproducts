import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";
import { CourseCardImage } from "@/components/course/CourseCardImage";
import { buyCourseAction } from "./actions";

function fmtDuration(sec: number | null | undefined) {
  if (!sec || sec <= 0) return "";
  const m = Math.round(sec / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h}h ${rem}m` : `${h}h`;
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await db.course.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" } } },
      },
    },
  });
  if (!course || !course.isPublished) notFound();

  const { userId } = await auth();
  const enrollment = userId
    ? await db.enrollment.findUnique({
        where: { userId_courseId: { userId, courseId: course.id } },
      })
    : null;

  const lessonCount = course.modules.reduce((n, m) => n + m.lessons.length, 0);
  const totalSec = course.modules.reduce(
    (n, m) => n + m.lessons.reduce((a, l) => a + (l.durationSec ?? 0), 0),
    0,
  );
  const firstLesson = course.modules.flatMap((m) => m.lessons)[0];

  const buy = buyCourseAction.bind(null, course.id);

  async function goToLearn() {
    "use server";
    redirect(`/course/${slug}/learn`);
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl">
      <div className="text-sm text-muted-foreground mb-4">
        <Link href="/course" className="hover:text-primary">Courses</Link>
        <span className="mx-2">/</span>
        <span>{course.title}</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="aspect-[16/9] bg-muted rounded-xl overflow-hidden border">
            <CourseCardImage
              imageKey={course.thumbnailKey}
              alt={course.title}
              seed={course.slug}
            />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{course.title}</h1>
            <p className="mt-3 text-muted-foreground whitespace-pre-line">
              {course.description}
            </p>
          </div>

          <section>
            <h2 className="text-xl font-semibold mb-3">Curriculum</h2>
            {course.modules.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Curriculum is being finalized.
              </p>
            ) : (
              <div className="space-y-4">
                {course.modules.map((mod) => (
                  <div key={mod.id} className="bg-card border rounded-lg">
                    <div className="px-4 py-3 border-b bg-muted/40 flex items-center justify-between">
                      <div className="font-medium">
                        {mod.order}. {mod.title}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {mod.lessons.length} lesson{mod.lessons.length === 1 ? "" : "s"}
                      </div>
                    </div>
                    <ul className="divide-y">
                      {mod.lessons.map((ls) => (
                        <li key={ls.id} className="px-4 py-2 flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground w-6 text-right">
                              {ls.order}.
                            </span>
                            <span>{ls.title}</span>
                            {ls.isPreview && (
                              <span className="ml-2 text-xs text-primary font-medium">
                                Preview
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {fmtDuration(ls.durationSec)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="bg-card border rounded-xl p-6 h-fit sticky top-24">
          <div className="text-xs tracking-wider uppercase text-muted-foreground">
            Price
          </div>
          <div className="text-3xl font-bold text-primary mt-1">
            {formatKES(course.priceKES)}
          </div>
          <div className="mt-4 space-y-1 text-sm text-muted-foreground">
            <div>{course.modules.length} module{course.modules.length === 1 ? "" : "s"}</div>
            <div>{lessonCount} lesson{lessonCount === 1 ? "" : "s"}</div>
            {totalSec > 0 && <div>{fmtDuration(totalSec)} of content</div>}
            <div>Lifetime access</div>
          </div>

          {enrollment ? (
            <form action={goToLearn} className="mt-5">
              <button className="h-11 w-full rounded-md bg-primary text-primary-foreground font-semibold hover:opacity-90">
                Continue learning →
              </button>
            </form>
          ) : (
            <form action={buy} className="mt-5">
              <button className="h-11 w-full rounded-md bg-primary text-primary-foreground font-semibold hover:opacity-90">
                Buy with M-Pesa
              </button>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                You&apos;ll enter your phone on the next step and receive an STK push.
              </p>
            </form>
          )}

          {firstLesson?.isPreview && (
            <div className="mt-5 border-t pt-5">
              <Link
                href={`/course/${course.slug}/learn/${firstLesson.id}`}
                className="text-sm text-primary hover:underline"
              >
                ▶ Watch preview lesson
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
