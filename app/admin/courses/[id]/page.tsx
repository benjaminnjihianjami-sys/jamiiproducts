import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { CourseForm } from "../CourseForm";
import {
  updateCourse,
  deleteCourse,
  createModule,
  updateModule,
  deleteModule,
  createLesson,
  updateLesson,
  deleteLesson,
} from "../actions";

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await db.course.findUnique({
    where: { id },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" } } },
      },
    },
  });
  if (!course) notFound();

  const save = updateCourse.bind(null, id);
  const remove = async () => {
    "use server";
    await deleteCourse(id);
  };
  const addModule = createModule.bind(null, id);

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Edit course</h1>
          <p className="text-sm text-muted-foreground mt-1">/{course.slug}</p>
        </div>
        <div className="flex gap-3 items-center">
          <Link
            href={`/course/${course.slug}`}
            className="text-sm text-muted-foreground hover:underline"
          >
            View →
          </Link>
          <Link href="/admin/courses" className="text-sm text-muted-foreground hover:underline">
            ← Back
          </Link>
        </div>
      </div>

      <CourseForm course={course} action={save} />

      <section className="bg-card border rounded-xl p-6">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">Curriculum</h2>
            <p className="text-sm text-muted-foreground">
              Modules group lessons. Lessons hold the HLS master key (admin uploads HLS bundle directly to R2 for MVP).
            </p>
          </div>
        </div>

        <form action={addModule} className="flex gap-2 mb-6">
          <input
            name="title"
            required
            placeholder="New module title"
            className="flex-1 h-9 px-3 rounded-md border bg-background"
          />
          <button className="h-9 px-4 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90">
            + Add module
          </button>
        </form>

        {course.modules.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No modules yet. Add one above to get started.
          </p>
        ) : (
          <div className="space-y-6">
            {course.modules.map((mod) => {
              const saveModule = updateModule.bind(null, mod.id);
              const removeModule = async () => {
                "use server";
                await deleteModule(mod.id);
              };
              const addLesson = createLesson.bind(null, mod.id);
              return (
                <div key={mod.id} className="border rounded-lg">
                  <div className="flex items-center justify-between p-4 bg-muted/40 border-b">
                    <form action={saveModule} className="flex items-center gap-2 flex-1">
                      <span className="text-xs font-mono text-muted-foreground w-6">
                        {mod.order}
                      </span>
                      <input
                        name="title"
                        defaultValue={mod.title}
                        className="flex-1 h-8 px-2 rounded-md border bg-background text-sm font-medium"
                      />
                      <button className="text-xs text-primary hover:underline">Save</button>
                    </form>
                    <form action={removeModule} className="ml-3">
                      <button className="text-xs text-destructive hover:underline">
                        Delete
                      </button>
                    </form>
                  </div>

                  <div className="divide-y">
                    {mod.lessons.map((ls) => {
                      const saveLesson = updateLesson.bind(null, ls.id);
                      const removeLesson = async () => {
                        "use server";
                        await deleteLesson(ls.id);
                      };
                      return (
                        <form
                          key={ls.id}
                          action={saveLesson}
                          className="p-4 grid grid-cols-1 md:grid-cols-[2rem_2fr_3fr_6rem_auto_auto] gap-2 items-center text-sm"
                        >
                          <span className="text-xs font-mono text-muted-foreground">
                            {ls.order}
                          </span>
                          <input
                            name="title"
                            defaultValue={ls.title}
                            className="h-8 px-2 rounded-md border bg-background"
                            placeholder="Lesson title"
                          />
                          <input
                            name="hlsMasterKey"
                            defaultValue={ls.hlsMasterKey ?? ""}
                            className="h-8 px-2 rounded-md border bg-background font-mono text-xs"
                            placeholder="videos/<lessonId>/master.m3u8"
                          />
                          <input
                            name="durationSec"
                            type="number"
                            min="0"
                            defaultValue={ls.durationSec ?? ""}
                            className="h-8 px-2 rounded-md border bg-background"
                            placeholder="sec"
                          />
                          <label className="flex items-center gap-1 text-xs">
                            <input
                              type="checkbox"
                              name="isPreview"
                              defaultChecked={ls.isPreview}
                            />
                            Preview
                          </label>
                          <div className="flex gap-2 justify-end">
                            <button className="text-xs text-primary hover:underline">
                              Save
                            </button>
                            <button
                              formAction={removeLesson}
                              className="text-xs text-destructive hover:underline"
                            >
                              Delete
                            </button>
                          </div>
                        </form>
                      );
                    })}

                    <form
                      action={addLesson}
                      className="p-4 grid grid-cols-1 md:grid-cols-[2rem_2fr_3fr_6rem_auto_auto] gap-2 items-center text-sm bg-background/40"
                    >
                      <span className="text-xs font-mono text-muted-foreground">＋</span>
                      <input
                        name="title"
                        required
                        placeholder="New lesson title"
                        className="h-8 px-2 rounded-md border bg-background"
                      />
                      <input
                        name="hlsMasterKey"
                        placeholder="HLS master key (optional)"
                        className="h-8 px-2 rounded-md border bg-background font-mono text-xs"
                      />
                      <input
                        name="durationSec"
                        type="number"
                        min="0"
                        placeholder="sec"
                        className="h-8 px-2 rounded-md border bg-background"
                      />
                      <label className="flex items-center gap-1 text-xs">
                        <input type="checkbox" name="isPreview" />
                        Preview
                      </label>
                      <div className="flex gap-2 justify-end">
                        <button className="text-xs text-primary hover:underline">
                          + Add
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="bg-destructive/5 border border-destructive/30 rounded-xl p-6">
        <h2 className="font-semibold text-destructive">Danger zone</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Delete this course. Only possible if no one is enrolled.
        </p>
        <form action={remove} className="mt-4">
          <button className="h-9 px-4 rounded-md border border-destructive text-destructive hover:bg-destructive/10">
            Delete course
          </button>
        </form>
      </section>
    </div>
  );
}
