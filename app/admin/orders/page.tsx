import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { formatKES } from "@/lib/format";

type SearchValue = string | string[] | undefined;

function normalizeSearchValue(value: SearchValue) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function normalizeEnum<T extends string>(value: SearchValue, allowed: readonly T[]) {
  const normalized = normalizeSearchValue(value).toUpperCase();
  return allowed.includes(normalized as T) ? (normalized as T) : "";
}

function normalizeDate(value: SearchValue, boundary: "start" | "end") {
  const raw = normalizeSearchValue(value);
  if (!raw) return null;

  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return null;

  if (boundary === "start") {
    date.setHours(0, 0, 0, 0);
  } else {
    date.setHours(23, 59, 59, 999);
  }

  return date;
}

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams?: Promise<{
    q?: SearchValue;
    kind?: SearchValue;
    status?: SearchValue;
    provider?: SearchValue;
    dateFrom?: SearchValue;
    dateTo?: SearchValue;
  }>;
}) {
  const params = (await searchParams) ?? {};
  const query = normalizeSearchValue(params.q).trim();
  const kind = normalizeEnum(params.kind, ["SHOP", "COURSE"] as const);
  const status = normalizeEnum(
    params.status,
    ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"] as const,
  );
  const provider = normalizeEnum(params.provider, ["MPESA", "PESAPAL"] as const);
  const dateFrom = normalizeDate(params.dateFrom, "start");
  const dateTo = normalizeDate(params.dateTo, "end");

  const where: Prisma.OrderWhereInput = {
    ...(query
      ? {
          OR: [
            { number: { contains: query, mode: "insensitive" } },
            { user: { email: { contains: query, mode: "insensitive" } } },
            { user: { name: { contains: query, mode: "insensitive" } } },
          ],
        }
      : {}),
    ...(kind ? { kind } : {}),
    ...(status ? { status } : {}),
    ...(provider ? { payments: { some: { provider } } } : {}),
    ...(dateFrom || dateTo
      ? {
          createdAt: {
            ...(dateFrom ? { gte: dateFrom } : {}),
            ...(dateTo ? { lte: dateTo } : {}),
          },
        }
      : {}),
  };

  const orders = await db.order.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      invoice: true,
      user: true,
      payments: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
      _count: { select: { items: true } },
    },
  });

  const hasFilters = Boolean(query || kind || status || provider || dateFrom || dateTo);

  return (
    <div className="mx-auto max-w-7xl p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Orders</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track shop purchases, course purchases, payment methods, and fulfillment status in one place.
        </p>
      </div>

      <form className="mb-6 grid gap-3 rounded-xl border bg-card p-4 md:grid-cols-5 xl:grid-cols-6">
        <label className="text-sm md:col-span-2 xl:col-span-2">
          <span className="mb-1 block text-muted-foreground">Customer or order</span>
          <input
            name="q"
            defaultValue={query}
            placeholder="Order number, customer name, or email"
            className="h-10 w-full rounded-md border bg-background px-3"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-muted-foreground">Type</span>
          <select name="kind" defaultValue={kind} className="h-10 w-full rounded-md border bg-background px-3">
            <option value="">All</option>
            <option value="SHOP">Shop</option>
            <option value="COURSE">Course</option>
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-muted-foreground">Status</span>
          <select name="status" defaultValue={status} className="h-10 w-full rounded-md border bg-background px-3">
            <option value="">All</option>
            <option value="PENDING">Pending</option>
            <option value="PAID">Paid</option>
            <option value="SHIPPED">Shipped</option>
            <option value="DELIVERED">Delivered</option>
            <option value="CANCELLED">Cancelled</option>
            <option value="REFUNDED">Refunded</option>
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-muted-foreground">Provider</span>
          <select
            name="provider"
            defaultValue={provider}
            className="h-10 w-full rounded-md border bg-background px-3"
          >
            <option value="">All</option>
            <option value="MPESA">M-Pesa</option>
            <option value="PESAPAL">Pesapal</option>
          </select>
        </label>
        <div className="grid gap-3 md:grid-cols-2 xl:col-span-1">
          <label className="text-sm">
            <span className="mb-1 block text-muted-foreground">From</span>
            <input
              type="date"
              name="dateFrom"
              defaultValue={normalizeSearchValue(params.dateFrom)}
              className="h-10 w-full rounded-md border bg-background px-3"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1 block text-muted-foreground">To</span>
            <input
              type="date"
              name="dateTo"
              defaultValue={normalizeSearchValue(params.dateTo)}
              className="h-10 w-full rounded-md border bg-background px-3"
            />
          </label>
        </div>
        <div className="flex items-end gap-3 md:col-span-5 xl:col-span-6">
          <button className="inline-flex h-10 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground hover:opacity-90">
            Apply filters
          </button>
          {hasFilters ? (
            <Link href="/admin/orders" className="text-sm font-medium text-primary hover:underline">
              Reset filters
            </Link>
          ) : null}
          <span className="text-sm text-muted-foreground">
            {orders.length} order{orders.length === 1 ? "" : "s"}
          </span>
        </div>
      </form>

      <section className="overflow-hidden rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3 text-right">Items</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-muted-foreground">
                  No orders match the current filters.
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const latestPayment = order.payments[0];
                return (
                  <tr key={order.id} className="border-t">
                    <td className="px-4 py-3">
                      <div className="font-medium">{order.number}</div>
                      <div className="text-xs text-muted-foreground">
                        {order.createdAt.toLocaleString()}
                      </div>
                      {order.invoice ? (
                        <div className="text-xs text-muted-foreground">{order.invoice.number}</div>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">
                      <div>{order.user.name ?? "Unnamed customer"}</div>
                      <div className="text-xs text-muted-foreground">{order.user.email}</div>
                    </td>
                    <td className="px-4 py-3">{order.kind}</td>
                    <td className="px-4 py-3">
                      <div>{latestPayment?.displayName ?? "No payment attempt"}</div>
                      <div className="text-xs text-muted-foreground">
                        {latestPayment?.status ?? "PENDING"}
                        {latestPayment?.provider ? ` - ${latestPayment.provider}` : ""}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">{order._count.items}</td>
                    <td className="px-4 py-3 text-right">{formatKES(order.totalKES)}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-full bg-muted px-2 py-0.5 text-xs">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/admin/orders/${order.id}`} className="text-primary hover:underline">
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
