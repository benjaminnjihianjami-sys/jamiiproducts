import Link from "next/link";
import { ArrowRight, BadgeCheck, Search, SlidersHorizontal } from "lucide-react";
import { db } from "@/lib/db";
import { getActiveCart } from "@/lib/cart";
import {
  getShopProducts,
  normalizeShopQuery,
  normalizeShopSort,
  SHOP_SORT_OPTIONS,
} from "@/lib/shop";
import { ProductCard } from "@/components/shop/ProductCard";

function assetPath(...segments: string[]) {
  return `/${segments.map((segment) => encodeURIComponent(segment)).join("/")}`;
}

export default async function ShopHome({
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

  const [categories, products, cart] = await Promise.all([
    db.category.findMany({
      where: { parentId: null },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    getShopProducts({ query, sort }),
    getActiveCart({ createIfMissing: false }),
  ]);

  const hasFilters = Boolean(query) || sort !== "latest";
  const cartQuantities = new Map(cart?.items.map((item) => [item.productId, item.qty]) ?? []);

  return (
    <div className="pb-16">
      <section className="overflow-hidden border-b border-border/60 bg-[linear-gradient(135deg,rgba(247,242,232,0.98),rgba(255,255,255,0.96),rgba(231,211,186,0.6))]">
        <div className="container mx-auto grid gap-10 px-4 py-10 md:py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-4 py-2 text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent shadow-sm">
              <BadgeCheck className="size-3.5" />
              Shop Jamii Products
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              A warmer, faster way to shop Jamii&apos;s paper goods and packaging.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              Search first, browse by category, and move cleanly from product selection to
              cart and M-Pesa checkout. The storefront is now built to help customers find
              what they want faster.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-lg sm:row-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath("products", "1.jpg")}
                alt="Jamii paper products display"
                className="h-full min-h-[21rem] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-white">
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-white/80">
                  Featured collection
                </p>
                <p className="mt-2 text-2xl font-semibold">Paper goods for gifting and business use</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.75rem] border border-border/60 bg-card shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath("products", "2.jpg")}
                alt="Jamii production process"
                className="h-48 w-full object-cover"
              />
            </div>

            <div className="relative overflow-hidden rounded-[1.75rem] border border-border/60 bg-card shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath("products", "3.jpg")}
                alt="Jamii shopping flow visual"
                className="h-full min-h-[15rem] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-white">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-white/80">
                  Shopping flow
                </p>
                <Link
                  href="/shop/cart"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-white/85"
                >
                  Review cart flow
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog-filter" className="container mx-auto px-4 py-14">
        <div className="overflow-hidden rounded-[2rem] border border-border/70 bg-card p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="inline-block text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
                Find products faster
              </span>
            </div>
            <div className="rounded-full bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 py-2 text-sm font-medium text-foreground shadow-sm">
              {products.length} result{products.length === 1 ? "" : "s"}
            </div>
          </div>

          <form action="/shop" className="mt-6 grid gap-3 lg:grid-cols-[1fr_220px_auto]">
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
              href="/shop"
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
              <Link href="/shop" className="text-sm font-semibold text-primary hover:underline">
                Reset filters
              </Link>
            ) : null}
          </div>

          {query ? (
            <p className="mt-4 text-sm text-muted-foreground">
              Showing matches for <span className="font-semibold text-foreground">&quot;{query}&quot;</span>
            </p>
          ) : null}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-4">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block text-[0.72rem] font-bold uppercase tracking-[0.24em] text-accent">
              Shop results
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              {query
                ? `Results for "${query}"`
                : hasFilters
                  ? "Filtered products, ready for quick cart actions."
                  : "Latest products, now easier to scan and add."}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              Hover a product card to add it to cart immediately, then adjust quantities without
              leaving the grid.
            </p>
          </div>
          <Link
            href="/shop/products"
            className="text-sm font-semibold text-primary hover:underline"
          >
            Open the full catalog page
          </Link>
        </div>

        {products.length === 0 ? (
          <p className="rounded-[1.5rem] border border-dashed border-border bg-card p-8 text-center text-muted-foreground">
            No products matched those filters. Reset the search or browse the full catalog to
            see everything currently available.
          </p>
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
