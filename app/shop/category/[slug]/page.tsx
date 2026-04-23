import Link from "next/link";
import { notFound } from "next/navigation";
import { Search } from "lucide-react";
import { db } from "@/lib/db";
import { getActiveCart } from "@/lib/cart";
import {
  getShopProducts,
  normalizeShopQuery,
  normalizeShopSort,
  SHOP_SORT_OPTIONS,
} from "@/lib/shop";
import { ProductCard } from "@/components/shop/ProductCard";

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps<"/shop/category/[slug]"> & {
  searchParams?: Promise<{
    q?: string | string[];
    sort?: string | string[];
  }>;
}) {
  const [{ slug }, rawSearchParams] = await Promise.all([params, searchParams]);
  const query = normalizeShopQuery(rawSearchParams?.q);
  const sort = normalizeShopSort(rawSearchParams?.sort);

  const category = await db.category.findUnique({
    where: { slug },
  });
  if (!category) notFound();

  const [products, cart] = await Promise.all([
    getShopProducts({ query, sort, categorySlug: slug }),
    getActiveCart({ createIfMissing: false }),
  ]);
  const cartQuantities = new Map(cart?.items.map((item) => [item.productId, item.qty]) ?? []);

  return (
    <div className="container mx-auto px-4 py-10">
      <section className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-sm md:p-8">
        <Link href="/shop" className="text-sm font-medium text-muted-foreground hover:text-primary">
          Back to shop
        </Link>
        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-block text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Category
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{category.name}</h1>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Search within this department or sort the results to help customers narrow in quickly.
            </p>
          </div>
          <div className="rounded-full bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 py-2 text-sm font-medium text-foreground">
            {products.length} product{products.length === 1 ? "" : "s"}
          </div>
        </div>

        <form
          action={`/shop/category/${category.slug}`}
          className="mt-6 grid gap-3 lg:grid-cols-[1fr_220px_auto]"
        >
          <div className="flex h-12 items-center gap-3 rounded-full border border-border/70 bg-background px-4 shadow-sm">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder={`Search in ${category.name.toLowerCase()}`}
              className="h-full flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>

          <select
            name="sort"
            defaultValue={sort}
            className="h-12 rounded-full border border-border/70 bg-background px-4 text-sm shadow-sm outline-none"
          >
            {SHOP_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">
            Apply
          </button>
        </form>
      </section>

      <section className="mt-8">
        {products.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-border bg-card p-12 text-center">
            <p className="text-lg font-semibold">No products matched that search in {category.name}.</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Try another keyword or return to the full catalog.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href={`/shop/category/${category.slug}`}
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
              >
                Reset this category
              </Link>
              <Link
                href="/shop/products"
                className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 px-5 text-sm font-medium"
              >
                View all products
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                category={category}
                cartQuantity={cartQuantities.get(product.id) ?? 0}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
