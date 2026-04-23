import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";
import { getInvoiceDownloadUrl } from "@/lib/invoices";

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await db.user.findUnique({
    where: { id },
    include: {
      orders: {
        orderBy: { createdAt: "desc" },
        include: {
          invoice: true,
          payments: {
            orderBy: { createdAt: "desc" },
            take: 1,
          },
          items: true,
        },
      },
      enrollments: {
        orderBy: { purchasedAt: "desc" },
        include: {
          course: true,
          progress: true,
        },
      },
    },
  });
  if (!user) notFound();

  const totalSpent = user.orders
    .filter((order) => order.status === "PAID")
    .reduce((sum, order) => sum + order.totalKES, 0);

  const ordersWithInvoiceUrls = await Promise.all(
    user.orders.map(async (order) => ({
      ...order,
      invoiceUrl: order.invoice ? await getInvoiceDownloadUrl(order.invoice.pdfR2Key) : null,
    })),
  );

  return (
    <div className="mx-auto max-w-6xl p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{user.name ?? "Unnamed user"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="space-y-6">
          <div className="rounded-xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Account summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Role</dt>
                <dd>{user.role}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Phone</dt>
                <dd>{user.phone ?? "Not provided"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Paid spend</dt>
                <dd className="font-medium text-primary">{formatKES(totalSpent)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Orders</dt>
                <dd>{user.orders.length}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Courses owned</dt>
                <dd>{user.enrollments.length}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Course ownership</h2>
            {user.enrollments.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">No purchased courses yet.</p>
            ) : (
              <div className="mt-4 space-y-3">
                {user.enrollments.map((enrollment) => {
                  const completedLessons = enrollment.progress.filter((item) => item.completed).length;
                  return (
                    <div key={enrollment.id} className="rounded-lg border bg-muted/30 p-4 text-sm">
                      <div className="font-medium">{enrollment.course.title}</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Purchased {enrollment.purchasedAt.toLocaleDateString()} - {completedLessons} completed lessons
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        <section className="rounded-xl border bg-card p-6">
          <h2 className="text-lg font-semibold">Purchase history</h2>
          {ordersWithInvoiceUrls.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No purchase history yet.</p>
          ) : (
            <div className="mt-4 space-y-4">
              {ordersWithInvoiceUrls.map((order) => (
                <div key={order.id} className="rounded-lg border bg-muted/30 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-medium">
                        <Link href={`/admin/orders/${order.id}`} className="text-primary hover:underline">
                          {order.number}
                        </Link>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {order.kind} - {order.createdAt.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-right text-sm">
                      <div>{order.status}</div>
                      <div className="font-medium text-primary">{formatKES(order.totalKES)}</div>
                    </div>
                  </div>
                  <div className="mt-3 text-sm text-muted-foreground">
                    Payment: {order.payments[0]?.displayName ?? "No payment attempt"} - {order.payments[0]?.status ?? "PENDING"}
                  </div>
                  <div className="mt-3 space-y-2">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-sm">
                        <span>{item.titleAtPurchase}</span>
                        <span>
                          {item.qty} x {formatKES(item.priceAtPurchase)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="inline-flex h-9 items-center rounded-md border px-4 text-sm font-medium hover:bg-muted"
                    >
                      View order
                    </Link>
                    {order.invoiceUrl ? (
                      <Link
                        href={order.invoiceUrl}
                        target="_blank"
                        className="inline-flex h-9 items-center rounded-md border px-4 text-sm font-medium hover:bg-muted"
                      >
                        Download invoice
                      </Link>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
