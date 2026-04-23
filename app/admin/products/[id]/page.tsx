import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { updateProduct } from "../actions";
import { ProductForm } from "../ProductForm";

export default async function EditProductPage({
  params,
}: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    db.product.findUnique({ where: { id } }),
    db.category.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!product) notFound();

  const updateWithId = updateProduct.bind(null, id);

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-muted-foreground hover:underline">
          ← Back to products
        </Link>
        <h1 className="text-3xl font-bold mt-2">Edit product</h1>
      </div>
      <ProductForm categories={categories} product={product} action={updateWithId} />
    </div>
  );
}
