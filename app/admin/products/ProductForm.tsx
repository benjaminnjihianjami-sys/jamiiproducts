import Link from "next/link";
import { ProductImage } from "./ProductImage";
import type { Category, Product } from "@prisma/client";

type Props = {
  categories: Category[];
  product?: Product | null;
  action: (formData: FormData) => Promise<void>;
};

export function ProductForm({ categories, product, action }: Props) {
  return (
    <form action={action} className="bg-card border rounded-xl p-6 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1 text-sm">
          <span>Name</span>
          <input
            name="name"
            required
            defaultValue={product?.name ?? ""}
            className="h-9 px-3 rounded-md border bg-background"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>Slug (optional)</span>
          <input
            name="slug"
            defaultValue={product?.slug ?? ""}
            className="h-9 px-3 rounded-md border bg-background"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>Category</span>
          <select
            name="categoryId"
            required
            defaultValue={product?.categoryId ?? ""}
            className="h-9 px-3 rounded-md border bg-background"
          >
            <option value="" disabled>
              — select —
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>Brand (optional)</span>
          <input
            name="brand"
            defaultValue={product?.brand ?? ""}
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
            defaultValue={product?.priceKES ?? ""}
            className="h-9 px-3 rounded-md border bg-background"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span>Stock</span>
          <input
            name="stock"
            type="number"
            min="0"
            step="1"
            defaultValue={product?.stock ?? 0}
            className="h-9 px-3 rounded-md border bg-background"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1 text-sm">
        <span>Description</span>
        <textarea
          name="description"
          rows={4}
          defaultValue={product?.description ?? ""}
          className="px-3 py-2 rounded-md border bg-background"
        />
      </label>

      {product && product.images.length > 0 && (
        <div className="space-y-2">
          <div className="text-sm font-medium">Current images (uncheck to remove)</div>
          <div className="flex flex-wrap gap-3">
            {product.images.map((key) => (
              <div key={key} className="flex flex-col items-center gap-1">
                <ProductImage imageKey={key} alt={product.name} size={80} />
                <label className="text-xs flex items-center gap-1">
                  <input
                    type="checkbox"
                    name="keepImages"
                    value={key}
                    defaultChecked
                  />
                  Keep
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      <label className="flex flex-col gap-1 text-sm">
        <span>Add images</span>
        <input name="images" type="file" accept="image/*" multiple />
        <span className="text-xs text-muted-foreground">
          First image is the primary thumbnail.
        </span>
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input
          name="isActive"
          type="checkbox"
          defaultChecked={product?.isActive ?? true}
        />
        <span>Active (visible in shop)</span>
      </label>

      <div className="flex gap-2 pt-2">
        <button className="h-9 px-4 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90">
          {product ? "Save" : "Create"}
        </button>
        <Link
          href="/admin/products"
          className="h-9 px-4 rounded-md border inline-flex items-center hover:bg-muted"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
