"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type OrderStatus = "PENDING" | "PAID" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "REFUNDED";

const DOT_COLOR: Record<OrderStatus, string> = {
  PENDING: "bg-amber-500",
  PAID: "bg-emerald-500",
  SHIPPED: "bg-sky-500",
  DELIVERED: "bg-emerald-600",
  CANCELLED: "bg-rose-500",
  REFUNDED: "bg-rose-500",
};

export function OrderStatusPoller({
  orderId,
  initialStatus,
}: {
  orderId: string;
  initialStatus: OrderStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<OrderStatus>(initialStatus);

  useEffect(() => {
    if (status !== "PENDING") return;
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}/status`, { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { status: OrderStatus };
        if (data.status !== status) {
          setStatus(data.status);
          router.refresh();
        }
      } catch {
        /* keep polling */
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [orderId, status, router]);

  return (
    <div className="mt-4 flex items-center gap-2 text-sm">
      <span className={`inline-block size-2.5 rounded-full ${DOT_COLOR[status]} ${status === "PENDING" ? "animate-pulse" : ""}`} />
      <span className="font-medium">Status: {status}</span>
    </div>
  );
}
