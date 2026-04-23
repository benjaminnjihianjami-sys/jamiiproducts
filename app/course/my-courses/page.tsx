import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { CourseCardImage } from "@/components/course/CourseCardImage";

export default async function MyCoursesPage() {
  const user = await requireUser();

  const enrollments = await db.enrollment.findMany({
    where: { userId: user.id },
    orderBy: { purchasedAt: "desc" },
    include: {
      course: {
        include: {
          modules: { select: { _count: { select: { lessons: true } } } },
        },
      },
      progress: true,
    },
  });

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-3xl md:text-4xl font-bold">My courses</h1>
      <p className="text-muted-foreground mt-2">
        Courses you&apos;ve purchased and can watch anytime.
      </p>

      {enrollments.length === 0 ? (
        <div className="mt-10 bg-card border rounded-xl p-10 text-center">
          <p className="text-muted-foreground">
            You haven&apos;t enrolled in any courses yet.
          </p>
          <Link
            href="/course"
            className="inline-flex mt-4 h-10 px-5 rounded-md bg-primary text-primary-foreground font-medium items-center hover:opacity-90"
          >
            Browse the catalog →
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {enrollments.map((e) => {
            const totalLessons = e.course.modules.reduce(
              (n, m) => n + m._count.lessons,
              0,
            );
            const completed = e.progress.filter((p) => p.completed).length;
            const pct = totalLessons === 0 ? 0 : Math.round((completed / totalLessons) * 100);
            return (
              <Link
                key={e.id}
                href={`/course/${e.course.slug}/learn`}
                className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition flex flex-col"
              >
                <div className="aspect-[16/9] bg-muted">
                  <CourseCardImage
                    imageKey={e.course.thumbnailKey}
                    alt={e.course.title}
                    seed={e.course.slug}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg">{e.course.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2 flex-1">
                    {e.course.description}
                  </p>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                      <span>
                        {completed} / {totalLessons} lessons
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
