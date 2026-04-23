import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { updateCategory } from "../actions";
import { CategoryImage } from "../CategoryImage";

export default async function EditCategoryPage({
  params,
}: PageProps<"/admin/categories/[id]">) {
  const { id } = await params;
  const category = await db.category.findUnique({ where: { id } });
  if (!category) notFound();

  const parentOptions = await db.category.findMany({
    where: { id: { not: id } },
    orderBy: { name: "asc" },
  });

  const updateWithId = updateCategory.bind(null, id);

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/admin/categories" className="text-sm text-muted-foreground hover:underline">
          ← Back to categories
        </Link>
        <h1 className="text-3xl font-bold mt-2">Edit category</h1>
      </div>

      <form action={updateWithId} className="bg-card border rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-4">
          <CategoryImage imageKey={category.imageKey} name={category.name} size={80} />
          <div className="text-sm text-muted-foreground">
            Replace the image by selecting a new one below.
          </div>
        </div>

        <label className="flex flex-col gap-1 text-sm">
          <span>Name</span>
          <input
            name="name"
            required
            defaultValue={category.name}
            className="h-9 px-3 rounded-md border bg-background"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>Slug</span>
          <input
            name="slug"
            defaultValue={category.slug}
            className="h-9 px-3 rounded-md border bg-background"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>Parent category (optional)</span>
          <select
            name="parentId"
            defaultValue={category.parentId ?? ""}
            className="h-9 px-3 rounded-md border bg-background"
          >
            <option value="">— none —</option>
            {parentOptions.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>New image (optional)</span>
          <input name="image" type="file" accept="image/*" />
        </label>

        <div className="flex gap-2 pt-2">
          <button className="h-9 px-4 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90">
            Save
          </button>
          <Link
            href="/admin/categories"
            className="h-9 px-4 rounded-md border inline-flex items-center hover:bg-muted"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
