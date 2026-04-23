import Link from "next/link";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";
import { CourseThumb } from "./CourseThumb";

export default async function AdminCoursesPage() {
  const courses = await db.course.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { modules: true, enrollments: true } },
    },
  });

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Courses</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {courses.length} course{courses.length === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/admin/courses/new"
          className="h-9 px-4 rounded-md bg-primary text-primary-foreground font-medium inline-flex items-center hover:opacity-90"
        >
          + New course
        </Link>
      </div>

      <section className="bg-card border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 w-20">Thumb</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3 text-right">Modules</th>
              <th className="px-4 py-3 text-right">Enrolled</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                  No courses yet.
                </td>
              </tr>
            ) : (
              courses.map((c) => (
                <tr key={c.id} className="border-t">
                  <td className="px-4 py-3">
                    <CourseThumb imageKey={c.thumbnailKey} alt={c.title} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{c.title}</div>
                    <div className="text-xs text-muted-foreground">/{c.slug}</div>
                  </td>
                  <td className="px-4 py-3 text-right">{c._count.modules}</td>
                  <td className="px-4 py-3 text-right">{c._count.enrollments}</td>
                  <td className="px-4 py-3 text-right">{formatKES(c.priceKES)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        "inline-flex px-2 py-0.5 rounded-full text-xs " +
                        (c.isPublished
                          ? "bg-accent/15 text-accent"
                          : "bg-muted text-muted-foreground")
                      }
                    >
                      {c.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/courses/${c.id}`}
                      className="text-primary hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
