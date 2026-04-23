import Link from "next/link";
import { CourseThumb } from "./CourseThumb";
import type { Course } from "@prisma/client";

type Props = {
  course?: Course | null;
  action: (formData: FormData) => Promise<void>;
};

export function CourseForm({ course, action }: Props) {
  return (
    <form action={action} className="bg-card border rounded-xl p-6 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1 text-sm">
          <span>Title</span>
          <input
            name="title"
            required
            defaultValue={course?.title ?? ""}
            className="h-9 px-3 rounded-md border bg-background"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>Slug (optional)</span>
          <input
            name="slug"
            defaultValue={course?.slug ?? ""}
            className="h-9 px-3 rounded-md border bg-background"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>Price (KES)</span>
          <input
            name="priceKES"
            type="number"
            min="0"
            step="1"
            required
            defaultValue={course?.priceKES ?? ""}
            className="h-9 px-3 rounded-md border bg-background"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1 text-sm">
        <span>Description</span>
        <textarea
          name="description"
          rows={5}
          defaultValue={course?.description ?? ""}
          className="px-3 py-2 rounded-md border bg-background"
        />
      </label>

      {course?.thumbnailKey && (
        <div className="space-y-2">
          <div className="text-sm font-medium">Current thumbnail</div>
          <div className="flex items-center gap-3">
            <CourseThumb imageKey={course.thumbnailKey} alt={course.title} size={80} />
            <label className="text-xs flex items-center gap-1">
              <input type="checkbox" name="keepThumb" defaultChecked />
              Keep
            </label>
          </div>
        </div>
      )}

      <label className="flex flex-col gap-1 text-sm">
        <span>{course?.thumbnailKey ? "Replace thumbnail" : "Thumbnail"}</span>
        <input name="thumbnail" type="file" accept="image/*" />
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input
          name="isPublished"
          type="checkbox"
          defaultChecked={course?.isPublished ?? false}
        />
        <span>Published (visible in course catalog)</span>
      </label>

      <div className="flex gap-2 pt-2">
        <button className="h-9 px-4 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90">
          {course ? "Save" : "Create"}
        </button>
        <Link
          href="/admin/courses"
          className="h-9 px-4 rounded-md border inline-flex items-center hover:bg-muted"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
