import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { formatKES } from "@/lib/format";
import { getInvoiceDownloadUrl } from "@/lib/invoices";
import { getOrderCheckoutContext } from "@/lib/payments";
import { retryPaymentAction } from "../../actions";
import { OrderStatusPoller } from "./OrderStatusPoller";

export default async function OrderStatusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const order = await getOrderCheckoutContext(id, user.id);
  if (!order) notFound();

  const latestPayment = order.payments[0] ?? null;
  const retry = retryPaymentAction.bind(null, order.id);
  const firstCourse = order.items.find((item) => item.course)?.course ?? null;
  const invoiceUrl = order.invoice ? await getInvoiceDownloadUrl(order.invoice.pdfR2Key) : null;

  return (
    <div className="min-h-screen bg-[--jamii-cream,oklch(0.96_0.025_85)]">
      <header className="border-b bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/shop" className="font-bold text-xl">
            Jamii <span className="text-primary">Shop</span>
          </Link>
          <Link href="/shop" className="text-sm text-muted-foreground hover:underline">
            Continue shopping
          </Link>
        </div>
      </header>

      <div className="container mx-auto max-w-2xl px-4 py-10">
        <div className="rounded-xl border bg-card p-8">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Order</div>
          <h1 className="mt-1 text-2xl font-bold">{order.number}</h1>

          <OrderStatusPoller orderId={order.id} initialStatus={order.status} />

          {order.status === "PENDING" ? (
            <div className="mt-6 rounded-lg bg-muted/40 p-5">
              <p className="text-sm">
                Complete your payment using the method you selected. This page will update
                automatically once the payment provider confirms the transaction.
              </p>
              {latestPayment?.status === "FAILED" ? (
                <p className="mt-3 text-sm text-destructive">Last attempt failed. Try again below.</p>
              ) : null}
              <form action={retry} className="mt-4">
                <button className="text-sm text-primary hover:underline">Retry payment</button>
              </form>
            </div>
          ) : null}

          {order.status === "PAID" ? (
            <div className="mt-6 rounded-lg border border-accent/30 bg-accent/10 p-5 text-accent">
              <div className="font-semibold">Payment received</div>
              {order.kind === "COURSE" && firstCourse ? (
                <>
                  <p className="mt-1 text-sm text-foreground">
                    You&apos;re enrolled in <strong>{firstCourse.title}</strong>.
                  </p>
                  <Link
                    href={`/course/${firstCourse.slug}/learn`}
                    className="mt-3 inline-flex h-9 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground hover:opacity-90"
                  >
                    Start learning
                  </Link>
                </>
              ) : (
                <p className="mt-1 text-sm text-foreground">
                  Thank you. We&apos;ll prepare your order and keep the fulfillment record under your account.
                </p>
              )}
              {invoiceUrl ? (
                <Link
                  href={invoiceUrl}
                  target="_blank"
                  className="mt-3 inline-flex h-9 items-center rounded-md border border-accent/30 bg-background px-4 font-medium text-foreground hover:bg-muted"
                >
                  Download invoice
                </Link>
              ) : null}
            </div>
          ) : null}

          {order.status === "CANCELLED" || order.status === "REFUNDED" ? (
            <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/10 p-5 text-destructive">
              <div className="font-semibold">Order {order.status.toLowerCase()}</div>
              <p className="mt-1 text-sm">Contact support if you believe this is an error.</p>
            </div>
          ) : null}

          <dl className="mt-8 space-y-2 text-sm">
            <div className="flex justify-between border-t pt-3">
              <dt className="text-muted-foreground">Payment method</dt>
              <dd>{latestPayment?.displayName ?? "Pending selection"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Payment status</dt>
              <dd>{latestPayment?.status ?? "PENDING"}</dd>
            </div>
            {latestPayment?.gatewayReceipt ? (
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Gateway reference</dt>
                <dd>{latestPayment.gatewayReceipt}</dd>
              </div>
            ) : null}
            <div className="flex justify-between border-t pt-3">
              <dt className="text-muted-foreground">Items</dt>
              <dd>{order.items.reduce((count, item) => count + item.qty, 0)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Total</dt>
              <dd className="font-bold text-primary">{formatKES(order.totalKES)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
