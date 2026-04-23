import Link from "next/link";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";
import { CourseCardImage } from "@/components/course/CourseCardImage";

export default async function CourseCatalogPage() {
  const courses = await db.course.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
    include: {
      modules: {
        select: {
          lessons: { select: { durationSec: true } },
        },
      },
      _count: { select: { modules: true } },
    },
  });

  return (
    <div>
      <section className="border-b bg-gradient-to-b from-[--jamii-cream,oklch(0.96_0.025_85)] to-card">
        <div className="container mx-auto px-4 py-16 max-w-4xl text-center">
          <div className="text-xs tracking-widest text-primary font-semibold uppercase mb-3">
            Learn the craft
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">
            Online courses from Jamii
          </h1>
          <p className="mt-4 text-muted-foreground">
            Practical, hands-on video lessons covering paper products, packaging,
            and sustainable small-business skills.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Available courses</h2>
        {courses.length === 0 ? (
          <p className="text-muted-foreground">
            No courses published yet. Check back soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => {
              const lessonCount = c.modules.reduce((n, m) => n + m.lessons.length, 0);
              const totalSec = c.modules.reduce(
                (n, m) => n + m.lessons.reduce((a, l) => a + (l.durationSec ?? 0), 0),
                0,
              );
              const mins = Math.round(totalSec / 60);
              return (
                <Link
                  key={c.id}
                  href={`/course/${c.slug}`}
                  className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition"
                >
                  <div className="aspect-[16/9] bg-muted overflow-hidden">
                    <CourseCardImage
                      imageKey={c.thumbnailKey}
                      alt={c.title}
                      seed={c.slug}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg">{c.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {c.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="text-xs text-muted-foreground">
                        {c._count.modules} module{c._count.modules === 1 ? "" : "s"} · {lessonCount} lesson{lessonCount === 1 ? "" : "s"}
                        {mins > 0 ? ` · ${mins} min` : ""}
                      </div>
                      <div className="font-bold text-primary">
                        {formatKES(c.priceKES)}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
