import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getActiveCart } from "@/lib/cart";
import { ShopImage } from "@/components/shop/ShopImage";
import { Stars } from "@/components/shop/Stars";
import { formatKES } from "@/lib/format";
import { ProductCard } from "@/components/shop/ProductCard";
import { addProductToCartAction } from "./actions";

export default async function ProductPage({
  params,
}: PageProps<"/shop/product/[slug]">) {
  const { slug } = await params;
  const product = await db.product.findUnique({
    where: { slug },
    include: { category: true },
  });
  if (!product || !product.isActive) notFound();

  const [related, cart] = await Promise.all([
    db.product.findMany({
      where: {
        categoryId: product.categoryId,
        id: { not: product.id },
        isActive: true,
      },
      take: 6,
      include: { category: true },
    }),
    getActiveCart({ createIfMissing: false }),
  ]);
  const cartQuantities = new Map(cart?.items.map((item) => [item.productId, item.qty]) ?? []);

  const addToCart = addProductToCartAction.bind(null, product.id);

  return (
    <div className="container mx-auto px-4 py-10">
      <nav className="text-sm text-muted-foreground mb-6 flex gap-2">
        <Link href="/shop" className="hover:text-primary">Shop</Link>
        <span>/</span>
        <Link href={`/shop/category/${product.category.slug}`} className="hover:text-primary">
          {product.category.name}
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Gallery */}
        <div>
          <div className="aspect-square rounded-xl overflow-hidden border bg-card">
            <ShopImage
              imageKey={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              fallback={`https://picsum.photos/seed/${encodeURIComponent(product.slug)}/800/800`}
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-2">
              {product.images.slice(0, 5).map((key) => (
                <div key={key} className="aspect-square rounded-md overflow-hidden border bg-card">
                  <ShopImage
                    imageKey={key}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <span className="text-xs uppercase tracking-wider text-accent font-bold">
            {product.category.name}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mt-2">{product.name}</h1>
          <div className="flex items-center gap-3 mt-2">
            <Stars rating={4} />
            <span className="text-xs text-muted-foreground">Be the first to review</span>
          </div>

          <div className="mt-5 text-3xl font-bold text-primary">
            {formatKES(product.priceKES)}
          </div>

          {product.description && (
            <p className="mt-5 text-muted-foreground leading-relaxed">{product.description}</p>
          )}

          <div className="mt-6 flex items-center gap-3 text-sm">
            <span
              className={
                "px-2 py-1 rounded " +
                (product.stock > 0 ? "bg-accent/15 text-accent" : "bg-muted text-muted-foreground")
              }
            >
              {product.stock > 0 ? `In stock · ${product.stock} available` : "Out of stock"}
            </span>
            {product.brand && (
              <span className="text-muted-foreground">Brand: {product.brand}</span>
            )}
          </div>

          <form action={addToCart} className="mt-8 flex items-center gap-3">
            <input
              name="qty"
              type="number"
              min="1"
              defaultValue="1"
              className="h-11 w-20 px-3 rounded-md border bg-background text-center"
            />
            <button
              disabled={product.stock === 0}
              className="h-11 px-6 rounded-md bg-primary text-primary-foreground font-semibold hover:opacity-90 disabled:opacity-50"
            >
              Add to cart
            </button>
          </form>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Related products</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                category={p.category}
                cartQuantity={cartQuantities.get(p.id) ?? 0}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
