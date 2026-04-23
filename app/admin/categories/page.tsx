import Link from "next/link";
import { db } from "@/lib/db";
import { createCategory, deleteCategory } from "./actions";
import { CategoryImage } from "./CategoryImage";

export default async function AdminCategoriesPage() {
  const categories = await db.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: { _count: { select: { products: true } } },
  });

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Circular thumbnails shown in the shop category strip.
          </p>
        </div>
      </div>

      <section className="bg-card border rounded-xl p-6 mb-8">
        <h2 className="font-semibold mb-4">New category</h2>
        <form action={createCategory} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <label className="flex flex-col gap-1 text-sm">
            <span>Name</span>
            <input name="name" required className="h-9 px-3 rounded-md border bg-background" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span>Slug (optional)</span>
            <input name="slug" className="h-9 px-3 rounded-md border bg-background" />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span>Image (optional)</span>
            <input name="image" type="file" accept="image/*" className="text-sm" />
          </label>
          <button className="h-9 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90">
            Create
          </button>
        </form>
      </section>

      <section className="bg-card border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 w-20">Image</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3 text-right">Products</th>
              <th className="px-4 py-3 text-right w-48">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                  No categories yet — create your first one above.
                </td>
              </tr>
            ) : (
              categories.map((c) => (
                <tr key={c.id} className="border-t">
                  <td className="px-4 py-3">
                    <CategoryImage imageKey={c.imageKey} name={c.name} />
                  </td>
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.slug}</td>
                  <td className="px-4 py-3 text-right">{c._count.products}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-2 justify-end">
                      <Link
                        href={`/admin/categories/${c.id}`}
                        className="text-primary hover:underline"
                      >
                        Edit
                      </Link>
                      <form
                        action={async () => {
                          "use server";
                          await deleteCategory(c.id);
                        }}
                      >
                        <button className="text-destructive hover:underline">Delete</button>
                      </form>
                    </div>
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
