import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { db } from "@/lib/db";
import { getActiveCart } from "@/lib/cart";
import {
  getShopProducts,
  normalizeShopQuery,
  normalizeShopSort,
  SHOP_SORT_OPTIONS,
} from "@/lib/shop";
import { ProductCard } from "@/components/shop/ProductCard";

export default async function AllProductsPage({
  searchParams,
}: {
  searchParams?: Promise<{
    q?: string | string[];
    sort?: string | string[];
  }>;
}) {
  const params = (await searchParams) ?? {};
  const query = normalizeShopQuery(params.q);
  const sort = normalizeShopSort(params.sort);

  const [products, categories, cart] = await Promise.all([
    getShopProducts({ query, sort }),
    db.category.findMany({
      where: { parentId: null },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    getActiveCart({ createIfMissing: false }),
  ]);

  const hasFilters = Boolean(query) || sort !== "latest";
  const cartQuantities = new Map(cart?.items.map((item) => [item.productId, item.qty]) ?? []);

  return (
    <div className="container mx-auto px-4 py-10">
      <section className="overflow-hidden rounded-[2rem] border border-border/70 bg-[linear-gradient(135deg,rgba(247,242,232,0.98),rgba(255,255,255,0.96),rgba(231,211,186,0.55))] p-6 shadow-sm md:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-block text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Shop catalog
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Search and scan the full product collection.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
              The search bar now works against product names, descriptions, brands, and
              categories so customers can get to the right item faster.
            </p>
          </div>
          <div className="rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm">
            {products.length} result{products.length === 1 ? "" : "s"}
          </div>
        </div>

        <form action="/shop/products" className="mt-6 grid gap-3 lg:grid-cols-[1fr_220px_auto]">
          <div className="flex h-12 items-center gap-3 rounded-full border border-border/70 bg-background px-4 shadow-sm">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search products, packaging, or categories"
              className="h-full flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>

          <label className="flex h-12 items-center gap-3 rounded-full border border-border/70 bg-background px-4 shadow-sm">
            <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" />
            <select
              name="sort"
              defaultValue={sort}
              className="h-full flex-1 bg-transparent text-sm outline-none"
            >
              {SHOP_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <button className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">
            Apply filters
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href="/shop/products"
            className={
              "rounded-full px-4 py-2 text-sm font-medium transition " +
              (!hasFilters
                ? "bg-primary text-primary-foreground"
                : "border border-border/70 bg-card text-foreground/80 hover:border-primary hover:text-primary")
            }
          >
            All products
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/shop/category/${category.slug}`}
              className="rounded-full border border-border/70 bg-card px-4 py-2 text-sm font-medium text-foreground/80 transition hover:border-primary hover:text-primary"
            >
              {category.name}
            </Link>
          ))}
          {hasFilters ? (
            <Link href="/shop/products" className="text-sm font-semibold text-primary hover:underline">
              Reset filters
            </Link>
          ) : null}
        </div>

        {query ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Showing matches for <span className="font-semibold text-foreground">&quot;{query}&quot;</span>
          </p>
        ) : null}
      </section>

      <section className="mt-8">
        {products.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-border bg-card p-12 text-center">
            <h2 className="text-2xl font-bold">No products matched that search.</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Try a broader keyword, browse by category, or reset the filters to see the full catalog.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/shop/products"
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
              >
                View all products
              </Link>
              <Link
                href="/shop"
                className="inline-flex h-11 items-center justify-center rounded-full border border-border/70 px-5 text-sm font-medium"
              >
                Back to shop home
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                category={product.category}
                cartQuantity={cartQuantities.get(product.id) ?? 0}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
