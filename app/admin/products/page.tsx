import Link from "next/link";
import { db } from "@/lib/db";
import { deleteProduct } from "./actions";
import { ProductImage } from "./ProductImage";
import { formatKES } from "@/lib/format";

export default async function AdminProductsPage() {
  const products = await db.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });
  const categoryCount = await db.category.count();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {products.length} product{products.length === 1 ? "" : "s"}
          </p>
        </div>
        {categoryCount === 0 ? (
          <div className="text-sm text-muted-foreground">
            Create a <Link href="/admin/categories" className="text-primary underline">category</Link> first.
          </div>
        ) : (
          <Link
            href="/admin/products/new"
            className="h-9 px-4 rounded-md bg-primary text-primary-foreground font-medium inline-flex items-center hover:opacity-90"
          >
            + New product
          </Link>
        )}
      </div>

      <section className="bg-card border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 w-20">Image</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-4 py-3 text-right">Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right w-40">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                  No products yet.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="px-4 py-3">
                    <ProductImage imageKey={p.images[0]} alt={p.name} />
                  </td>
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.category.name}</td>
                  <td className="px-4 py-3 text-right">{formatKES(p.priceKES)}</td>
                  <td className="px-4 py-3 text-right">{p.stock}</td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        "inline-flex px-2 py-0.5 rounded-full text-xs " +
                        (p.isActive
                          ? "bg-accent/15 text-accent"
                          : "bg-muted text-muted-foreground")
                      }
                    >
                      {p.isActive ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-2 justify-end">
                      <Link
                        href={`/admin/products/${p.id}`}
                        className="text-primary hover:underline"
                      >
                        Edit
                      </Link>
                      <form
                        action={async () => {
                          "use server";
                          await deleteProduct(p.id);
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
