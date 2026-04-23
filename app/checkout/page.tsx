import Link from "next/link";
import { redirect } from "next/navigation";
import { getActiveCart } from "@/lib/cart";
import { requireUser } from "@/lib/auth";
import { ShopImage } from "@/components/shop/ShopImage";
import { formatKES } from "@/lib/format";
import { getAvailableCheckoutPaymentMethods } from "@/lib/payments";
import { paymentMethodLabel } from "@/lib/payment-config";
import { placeOrderAction } from "./actions";

export default async function CheckoutPage() {
  const user = await requireUser();
  const cart = await getActiveCart({ createIfMissing: false });
  const items = cart?.items ?? [];
  if (items.length === 0) redirect("/shop/cart");
  const paymentMethods = await getAvailableCheckoutPaymentMethods();
  if (paymentMethods.length === 0) {
    throw new Error("No payment methods are currently configured.");
  }

  const subtotal = items.reduce((n, it) => n + it.product.priceKES * it.qty, 0);

  return (
    <div className="min-h-screen bg-[--jamii-cream,oklch(0.96_0.025_85)]">
      <header className="border-b bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/shop" className="font-bold text-xl">
            Jamii <span className="text-primary">Shop</span>
          </Link>
          <Link href="/shop/cart" className="text-sm text-muted-foreground hover:underline">
            Back to cart
          </Link>
        </div>
      </header>

      <div className="container mx-auto max-w-5xl px-4 py-10">
        <h1 className="mb-8 text-3xl font-bold md:text-4xl">Checkout</h1>

        <form action={placeOrderAction} className="grid gap-6 lg:grid-cols-3">
          <section className="space-y-5 rounded-xl border bg-card p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold">Shipping details</h2>

            <label className="flex flex-col gap-1 text-sm">
              <span>Full name</span>
              <input
                name="fullName"
                required
                defaultValue={user.name ?? ""}
                className="h-10 rounded-md border bg-background px-3"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              <span>M-Pesa phone number</span>
              <input
                name="phone"
                required
                placeholder="07XX XXX XXX"
                defaultValue={user.phone ?? ""}
                className="h-10 rounded-md border bg-background px-3"
              />
              <span className="text-xs text-muted-foreground">
                Required for M-Pesa. Card checkout will redirect you to Pesapal.
              </span>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              <span>Address</span>
              <input
                name="address"
                required
                placeholder="Street, building, etc."
                className="h-10 rounded-md border bg-background px-3"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              <span>City / town</span>
              <input name="city" required className="h-10 rounded-md border bg-background px-3" />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              <span>Order notes (optional)</span>
              <textarea name="notes" rows={3} className="rounded-md border bg-background px-3 py-2" />
            </label>

            <div className="space-y-3 rounded-lg border bg-muted/30 p-4">
              <h3 className="text-sm font-semibold">Payment method</h3>
              <div className="grid gap-3">
                {paymentMethods.map((method, index) => (
                  <label
                    key={method.id}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border bg-card px-4 py-3"
                  >
                    <input
                      type="radio"
                      name="paymentMethodCode"
                      value={method.code}
                      defaultChecked={index === 0}
                      className="mt-1"
                    />
                    <div>
                      <div className="font-medium">{paymentMethodLabel(method)}</div>
                      {method.instructions ? (
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {method.instructions}
                        </p>
                      ) : null}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </section>

          <aside className="h-fit rounded-xl border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold">Your order</h2>
            <ul className="mb-4 space-y-3 text-sm">
              {items.map((it) => (
                <li key={it.id} className="flex items-center gap-3">
                  <div className="size-12 shrink-0 overflow-hidden rounded-md bg-muted">
                    <ShopImage
                      imageKey={it.product.images[0]}
                      alt={it.product.name}
                      className="h-full w-full object-cover"
                      fallback={`https://picsum.photos/seed/${encodeURIComponent(it.product.slug)}/200/200`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate">{it.product.name}</div>
                    <div className="text-xs text-muted-foreground">x {it.qty}</div>
                  </div>
                  <div className="font-medium">{formatKES(it.product.priceKES * it.qty)}</div>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 border-t pt-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-medium">{formatKES(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd className="text-muted-foreground">TBD</dd>
              </div>
              <div className="flex justify-between border-t pt-2 text-base">
                <dt className="font-semibold">Total</dt>
                <dd className="font-bold text-primary">{formatKES(subtotal)}</dd>
              </div>
            </dl>
            <button className="mt-5 h-11 w-full rounded-md bg-primary font-semibold text-primary-foreground hover:opacity-90">
              Continue to payment
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Depending on the option you choose, we&apos;ll either send an M-Pesa prompt or redirect you to secure card checkout.
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}
