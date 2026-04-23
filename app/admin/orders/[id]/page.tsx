import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";
import { getInvoiceDownloadUrl } from "@/lib/invoices";
import { updateOrderStatusAction } from "../actions";

const ORDER_STATUSES = ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"] as const;

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await db.order.findUnique({
    where: { id },
    include: {
      user: true,
      invoice: true,
      items: { include: { product: true, course: true } },
      payments: {
        orderBy: { createdAt: "desc" },
        include: {
          events: { orderBy: { createdAt: "desc" } },
        },
      },
      enrollments: {
        include: {
          course: true,
        },
      },
    },
  });
  if (!order) notFound();

  const shipping = (order.shippingAddress ?? {}) as Record<string, string | null>;
  const latestPayment = order.payments[0] ?? null;
  const updateStatus = updateOrderStatusAction.bind(null, order.id);
  const invoiceUrl = order.invoice ? await getInvoiceDownloadUrl(order.invoice.pdfR2Key) : null;

  return (
    <div className="mx-auto max-w-6xl p-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Order detail</p>
          <h1 className="mt-2 text-3xl font-bold">{order.number}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {order.kind} order for {order.user.name ?? order.user.email}
          </p>
        </div>
        <form action={updateStatus} className="flex items-end gap-3">
          <label className="text-sm">
            <span className="mb-1 block">Status</span>
            <select
              name="status"
              defaultValue={order.status}
              className="h-10 rounded-md border bg-background px-3"
            >
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          <button className="h-10 rounded-md bg-primary px-4 font-medium text-primary-foreground hover:opacity-90">
            Update
          </button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="space-y-6">
          <div className="rounded-xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Purchased items</h2>
            <div className="mt-4 space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="rounded-lg border bg-muted/30 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-medium">{item.titleAtPurchase}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.productId ? "Shop product" : "Course"}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{formatKES(item.priceAtPurchase)}</div>
                      <div className="text-xs text-muted-foreground">Qty {item.qty}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Payment timeline</h2>
            {order.payments.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">No payment attempts yet.</p>
            ) : (
              <div className="mt-4 space-y-5">
                {order.payments.map((payment) => (
                  <div key={payment.id} className="rounded-lg border bg-muted/30 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="font-medium">{payment.displayName}</div>
                        <div className="text-xs text-muted-foreground">
                          {payment.provider} - {payment.methodType}
                        </div>
                      </div>
                      <div className="text-right text-sm">
                        <div>{payment.status}</div>
                        <div className="text-xs text-muted-foreground">
                          {payment.createdAt.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    {payment.gatewayReceipt ? (
                      <p className="mt-3 text-sm text-muted-foreground">
                        Reference: {payment.gatewayReceipt}
                      </p>
                    ) : null}
                    {payment.failureReason ? (
                      <p className="mt-3 text-sm text-destructive">{payment.failureReason}</p>
                    ) : null}
                    <div className="mt-4 space-y-2">
                      {payment.events.map((event) => (
                        <div
                          key={event.id}
                          className="flex items-start justify-between gap-3 rounded-md border bg-card px-3 py-2 text-sm"
                        >
                          <div>
                            <div className="font-medium">{event.eventType}</div>
                            {event.message ? (
                              <div className="text-xs text-muted-foreground">{event.message}</div>
                            ) : null}
                          </div>
                          <div className="text-right text-xs text-muted-foreground">
                            <div>{event.status ?? "N/A"}</div>
                            <div>{event.createdAt.toLocaleString()}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Customer details</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Name</dt>
                <dd>{order.user.name ?? "Unnamed customer"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Email</dt>
                <dd>
                  <Link href={`/admin/users/${order.userId}`} className="text-primary hover:underline">
                    {order.user.email}
                  </Link>
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Phone</dt>
                <dd>{shipping.phone ?? order.user.phone ?? "Not provided"}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Status</dt>
                <dd>{order.status}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Total</dt>
                <dd className="font-medium text-primary">{formatKES(order.totalKES)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Latest payment</dt>
                <dd>{latestPayment?.displayName ?? "None"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Invoice</dt>
                <dd>{order.invoice?.number ?? "Not generated"}</dd>
              </div>
            </dl>
            {invoiceUrl ? (
              <Link
                href={invoiceUrl}
                target="_blank"
                className="mt-4 inline-flex h-10 items-center rounded-md border px-4 text-sm font-medium hover:bg-muted"
              >
                Download invoice
              </Link>
            ) : null}
          </div>

          {order.kind === "SHOP" ? (
            <div className="rounded-xl border bg-card p-6">
              <h2 className="text-lg font-semibold">Shipping details</h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">Recipient</dt>
                  <dd>{shipping.fullName ?? "Not provided"}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">Address</dt>
                  <dd>{shipping.address ?? "Not provided"}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">City</dt>
                  <dd>{shipping.city ?? "Not provided"}</dd>
                </div>
                {shipping.notes ? (
                  <div className="pt-2 text-muted-foreground">Notes: {shipping.notes}</div>
                ) : null}
              </dl>
            </div>
          ) : (
            <div className="rounded-xl border bg-card p-6">
              <h2 className="text-lg font-semibold">Course access</h2>
              {order.enrollments.length === 0 ? (
                <p className="mt-4 text-sm text-muted-foreground">
                  Enrollment will appear here once the course order is paid and granted.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {order.enrollments.map((enrollment) => (
                    <div key={enrollment.id} className="rounded-lg border bg-muted/30 p-4 text-sm">
                      <div className="font-medium">{enrollment.course.title}</div>
                      <div className="text-xs text-muted-foreground">
                        Purchased {enrollment.purchasedAt.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
