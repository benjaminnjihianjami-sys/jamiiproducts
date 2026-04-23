import Link from "next/link";
import { ChevronRight, ShoppingBag } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { getActiveCart } from "@/lib/cart";
import { ShopSearchForm } from "@/components/shop/ShopSearchForm";

export async function ShopHeader() {
  const [{ userId }, categories, cart] = await Promise.all([
    auth(),
    db.category.findMany({
      where: { parentId: null },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    getActiveCart({ createIfMissing: false }),
  ]);
  const signedIn = !!userId;
  const itemCount = cart?.items.reduce((n, it) => n + it.qty, 0) ?? 0;

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="border-b border-border/60 bg-[--jamii-cream,oklch(0.96_0.025_85)]/90">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-muted-foreground">
          <span>Crafted in Kenya | Packaging, paper goods, and custom workshop orders</span>
          <nav className="flex items-center gap-4">
            <Link href="/">Main site</Link>
            <Link href="/course">Courses</Link>
            {!signedIn && <Link href="/login">Sign in</Link>}
          </nav>
        </div>
      </div>

      <div className="container mx-auto flex items-center gap-4 px-4 py-4 lg:gap-6">
        <Link href="/shop" className="shrink-0 whitespace-nowrap">
          <div className="text-[0.65rem] font-bold uppercase tracking-[0.28em] text-accent">
            Jamii Products
          </div>
          <div className="text-2xl font-bold tracking-tight">
            Jamii <span className="text-primary">Shop</span>
          </div>
        </Link>

        <div className="hidden flex-1 lg:block">
          <ShopSearchForm
            className="w-full"
            placeholder="Search gift bags, cake boxes, envelopes, packaging..."
          />
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Link
            href="/shop/products"
            className="hidden h-11 items-center rounded-full border border-border/70 px-4 text-sm font-medium transition hover:bg-card md:inline-flex"
          >
            Browse catalog
          </Link>
          <Link
            href="/shop/cart"
            className="inline-flex h-11 items-center gap-3 rounded-full border border-border/70 bg-card px-4 text-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-[--jamii-cream,oklch(0.96_0.025_85)] text-primary">
              <ShoppingBag className="size-4" />
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                Cart
              </span>
              <span className="block font-semibold text-foreground">
                {itemCount} item{itemCount === 1 ? "" : "s"}
              </span>
            </span>
            {itemCount > 0 && (
              <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground">
                {itemCount}
              </span>
            )}
            <ChevronRight className="hidden size-4 text-muted-foreground sm:block" />
          </Link>
          {signedIn && <UserButton />}
        </div>
      </div>

      <div className="container mx-auto px-4 pb-4 lg:hidden">
        <ShopSearchForm
          className="w-full"
          placeholder="Search products and categories"
          buttonLabel="Go"
        />
      </div>

      <nav className="border-t border-border/60 bg-card/70">
        <div className="container mx-auto flex gap-2 overflow-x-auto px-4 py-3 text-sm">
          <Link
            href="/shop"
            className="whitespace-nowrap rounded-full bg-primary px-4 py-2 font-semibold text-primary-foreground"
          >
            Shop home
          </Link>
          <Link
            href="/shop/products"
            className="whitespace-nowrap rounded-full border border-border/70 px-4 py-2 font-medium text-foreground/80 transition hover:border-primary hover:text-primary"
          >
            All products
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/shop/category/${c.slug}`}
              className="whitespace-nowrap rounded-full border border-border/70 px-4 py-2 text-foreground/70 transition hover:border-primary hover:text-primary"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
