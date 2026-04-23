import Link from "next/link";
import { getActiveCart } from "@/lib/cart";
import { ShopImage } from "@/components/shop/ShopImage";
import { formatKES } from "@/lib/format";
import { updateCartQty, removeFromCart } from "./actions";

export default async function CartPage() {
  const cart = await getActiveCart({ createIfMissing: false });
  const items = cart?.items ?? [];
  const subtotal = items.reduce((n, it) => n + it.product.priceKES * it.qty, 0);

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Your cart</h1>

      {items.length === 0 ? (
        <div className="bg-card border rounded-xl p-12 text-center">
          <p className="text-muted-foreground mb-4">Your cart is empty.</p>
          <Link
            href="/shop"
            className="h-10 px-5 rounded-md bg-primary text-primary-foreground font-semibold inline-flex items-center hover:opacity-90"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 bg-card border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3 text-right">Price</th>
                  <th className="px-4 py-3 text-center w-32">Qty</th>
                  <th className="px-4 py-3 text-right">Line total</th>
                  <th className="px-4 py-3 w-12"></th>
                </tr>
              </thead>
              <tbody>
                {items.map((it) => {
                  const updateWith = updateCartQty.bind(null, it.productId);
                  const removeWith = removeFromCart.bind(null, it.productId);
                  return (
                    <tr key={it.id} className="border-t align-middle">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="size-14 rounded-md overflow-hidden bg-muted shrink-0">
                            <ShopImage
                              imageKey={it.product.images[0]}
                              alt={it.product.name}
                              className="w-full h-full object-cover"
                              fallback={`https://picsum.photos/seed/${encodeURIComponent(it.product.slug)}/200/200`}
                            />
                          </div>
                          <Link
                            href={`/shop/product/${it.product.slug}`}
                            className="font-medium hover:text-primary"
                          >
                            {it.product.name}
                          </Link>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">{formatKES(it.product.priceKES)}</td>
                      <td className="px-4 py-3">
                        <form action={updateWith} className="flex items-center gap-1 justify-center">
                          <input
                            name="qty"
                            type="number"
                            min="0"
                            defaultValue={it.qty}
                            className="h-8 w-16 px-2 rounded-md border bg-background text-center"
                          />
                          <button className="text-xs text-primary hover:underline">update</button>
                        </form>
                      </td>
                      <td className="px-4 py-3 text-right font-semibold">
                        {formatKES(it.product.priceKES * it.qty)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <form action={async () => { "use server"; await removeWith(); }}>
                          <button className="text-destructive hover:underline text-xs">
                            Remove
                          </button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <aside className="bg-card border rounded-xl p-6 h-fit">
            <h2 className="font-semibold text-lg mb-4">Order summary</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-medium">{formatKES(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd className="text-muted-foreground">Calculated at checkout</dd>
              </div>
              <div className="border-t pt-3 flex justify-between text-base">
                <dt className="font-semibold">Total</dt>
                <dd className="font-bold text-primary">{formatKES(subtotal)}</dd>
              </div>
            </dl>
            <Link
              href="/checkout"
              className="mt-5 h-11 w-full rounded-md bg-primary text-primary-foreground font-semibold inline-flex items-center justify-center hover:opacity-90"
            >
              Checkout
            </Link>
            <Link
              href="/shop"
              className="mt-2 h-10 w-full rounded-md border inline-flex items-center justify-center hover:bg-muted text-sm"
            >
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
