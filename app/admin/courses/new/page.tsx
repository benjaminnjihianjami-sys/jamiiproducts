import Link from "next/link";
import { CourseForm } from "../CourseForm";
import { createCourse } from "../actions";

export default function NewCoursePage() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">New course</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Create the course, then add modules and lessons on the next screen.
          </p>
        </div>
        <Link href="/admin/courses" className="text-sm text-muted-foreground hover:underline">
          ← Back
        </Link>
      </div>
      <CourseForm action={createCourse} />
    </div>
  );
}
