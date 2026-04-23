import Link from "next/link";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";
import { getInvoiceDownloadUrl } from "@/lib/invoices";

export default async function AdminInvoicesPage() {
  const invoices = await db.invoice.findMany({
    orderBy: { issuedAt: "desc" },
    include: {
      order: {
        include: {
          user: true,
          payments: {
            orderBy: { createdAt: "desc" },
            take: 1,
          },
        },
      },
    },
  });

  const invoiceRows = await Promise.all(
    invoices.map(async (invoice) => ({
      ...invoice,
      downloadUrl: await getInvoiceDownloadUrl(invoice.pdfR2Key),
    })),
  );

  return (
    <div className="mx-auto max-w-7xl p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Invoices</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Paid-order invoices linked to the unified order and payment ledger.
        </p>
      </div>

      <section className="overflow-hidden rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3">Invoice</th>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3">Issued</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoiceRows.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                  No invoices generated yet.
                </td>
              </tr>
            ) : (
              invoiceRows.map((invoice) => (
                <tr key={invoice.id} className="border-t">
                  <td className="px-4 py-3 font-medium">{invoice.number}</td>
                  <td className="px-4 py-3">
                    <div>{invoice.order.number}</div>
                    <div className="text-xs text-muted-foreground">{invoice.order.kind}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div>{invoice.order.user.name ?? "Unnamed customer"}</div>
                    <div className="text-xs text-muted-foreground">{invoice.order.user.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div>{invoice.order.payments[0]?.displayName ?? "No payment attempt"}</div>
                    <div className="text-xs text-muted-foreground">
                      {invoice.order.payments[0]?.gatewayReceipt ?? invoice.order.payments[0]?.status ?? "PENDING"}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">{formatKES(invoice.order.totalKES)}</td>
                  <td className="px-4 py-3">{invoice.issuedAt.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/orders/${invoice.orderId}`} className="text-primary hover:underline">
                        Order
                      </Link>
                      {invoice.downloadUrl ? (
                        <Link href={invoice.downloadUrl} target="_blank" className="text-primary hover:underline">
                          Download
                        </Link>
                      ) : (
                        <span className="text-muted-foreground">Unavailable</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
