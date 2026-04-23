import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";
import { getInvoiceDownloadUrl } from "@/lib/invoices";

export default async function AccountPurchasesPage() {
  const user = await requireUser();
  const orders = await db.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: {
      invoice: true,
      items: {
        include: {
          course: true,
          product: true,
        },
      },
      payments: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  const orderCards = await Promise.all(
    orders.map(async (order) => ({
      ...order,
      invoiceUrl: order.invoice ? await getInvoiceDownloadUrl(order.invoice.pdfR2Key) : null,
    })),
  );

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold md:text-4xl">My purchases</h1>
      <p className="mt-2 text-muted-foreground">
        A single record of your shop purchases and course payments.
      </p>

      {orderCards.length === 0 ? (
        <div className="mt-10 rounded-xl border bg-card p-10 text-center">
          <p className="text-muted-foreground">You haven&apos;t made any purchases yet.</p>
          <div className="mt-4 flex justify-center gap-3">
            <Link
              href="/shop"
              className="inline-flex h-10 items-center rounded-md bg-primary px-5 font-medium text-primary-foreground hover:opacity-90"
            >
              Shop products
            </Link>
            <Link
              href="/course"
              className="inline-flex h-10 items-center rounded-md border px-5 font-medium hover:bg-muted"
            >
              Browse courses
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {orderCards.map((order) => {
            const latestPayment = order.payments[0] ?? null;
            const isCourseOrder = order.kind === "COURSE";
            const firstCourse = order.items.find((item) => item.course)?.course ?? null;
            const shipping = (order.shippingAddress ?? {}) as Record<string, string | null>;

            return (
              <article key={order.id} className="rounded-xl border bg-card p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {order.kind} purchase
                    </div>
                    <h2 className="mt-1 text-xl font-semibold">{order.number}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {order.createdAt.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-primary">{formatKES(order.totalKES)}</div>
                    <div className="text-sm text-muted-foreground">{order.status}</div>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3 text-sm">
                        <span>{item.titleAtPurchase}</span>
                        <span className="text-muted-foreground">
                          {item.qty} x {formatKES(item.priceAtPurchase)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg border bg-muted/30 px-4 py-3 text-sm">
                    <div className="font-medium">{latestPayment?.displayName ?? "Payment pending"}</div>
                    <div className="mt-1 text-muted-foreground">
                      {latestPayment?.status ?? "PENDING"}
                      {latestPayment?.provider ? ` - ${latestPayment.provider}` : ""}
                    </div>
                    {latestPayment?.gatewayReceipt ? (
                      <div className="mt-1 text-xs text-muted-foreground">
                        Ref: {latestPayment.gatewayReceipt}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mt-4 grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
                  <div>
                    {isCourseOrder ? "Course access" : "Fulfillment"}:{" "}
                    <span className="font-medium text-foreground">{order.status}</span>
                  </div>
                  <div>
                    {isCourseOrder
                      ? `Purchase record: ${order.invoice?.number ?? "Invoice pending"}`
                      : `Shipping: ${shipping.city ?? "Address not provided"}`}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/checkout/order/${order.id}`}
                    className="inline-flex h-10 items-center rounded-md border px-4 text-sm font-medium hover:bg-muted"
                  >
                    View payment status
                  </Link>
                  {order.invoiceUrl ? (
                    <Link
                      href={order.invoiceUrl}
                      target="_blank"
                      className="inline-flex h-10 items-center rounded-md border px-4 text-sm font-medium hover:bg-muted"
                    >
                      Download invoice
                    </Link>
                  ) : null}
                  {isCourseOrder && firstCourse && order.status === "PAID" ? (
                    <Link
                      href={`/course/${firstCourse.slug}/learn`}
                      className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                      Continue course
                    </Link>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
