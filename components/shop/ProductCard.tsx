import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ShopImage } from "./ShopImage";
import { Stars } from "./Stars";
import { ProductCardCartControls } from "./ProductCardCartControls";
import { formatKES } from "@/lib/format";
import type { Product, Category } from "@prisma/client";

export function ProductCard({
  product,
  category,
  rating = 4,
  cartQuantity = 0,
}: {
  product: Product;
  category?: Pick<Category, "name"> | null;
  rating?: number;
  cartQuantity?: number;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-border/70 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/shop/product/${product.slug}`}
        className="relative block aspect-[4/4.25] overflow-hidden bg-muted"
      >
        <ShopImage
          imageKey={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          fallback={`https://picsum.photos/seed/${encodeURIComponent(product.slug)}/600/600`}
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
          {category?.name ? (
            <span className="rounded-full bg-card/95 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-accent shadow-sm">
              {category.name}
            </span>
          ) : null}
          <span
            className={
              "rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] shadow-sm " +
              (product.stock > 0
                ? "bg-[--jamii-cream,oklch(0.96_0.025_85)] text-primary"
                : "bg-card/95 text-muted-foreground")
            }
          >
            {product.stock > 0 ? "In stock" : "Sold out"}
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
          <span className="truncate">{product.brand ?? "Jamii Products"}</span>
          <Stars rating={rating} />
        </div>
        <div className="mt-3 flex items-start justify-between gap-2">
          <Link
            href={`/shop/product/${product.slug}`}
            className="line-clamp-2 text-base font-semibold leading-tight transition hover:text-primary"
          >
            {product.name}
          </Link>
        </div>
        {product.description && (
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        )}
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-xs text-muted-foreground">
              {product.stock > 0
                ? `${product.stock} ready to order`
                : "Check back for restock"}
            </div>
            <div className="mt-1 text-lg font-bold text-primary">{formatKES(product.priceKES)}</div>
          </div>
          <Link
            href={`/shop/product/${product.slug}`}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border/70 px-4 text-sm font-semibold transition hover:border-primary hover:text-primary"
          >
            View
            <ArrowRight className="size-4" />
          </Link>
          </div>
        </div>
        <ProductCardCartControls
          key={`${product.id}-${cartQuantity}`}
          productId={product.id}
          stock={product.stock}
          initialQuantity={cartQuantity}
        />
      </div>
    </article>
  );
}
