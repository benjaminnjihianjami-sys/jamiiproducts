import Link from "next/link";
import { db } from "@/lib/db";
import { createProduct } from "../actions";
import { ProductForm } from "../ProductForm";

export default async function NewProductPage() {
  const categories = await db.category.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-muted-foreground hover:underline">
          ← Back to products
        </Link>
        <h1 className="text-3xl font-bold mt-2">New product</h1>
      </div>
      <ProductForm categories={categories} action={createProduct} />
    </div>
  );
}
