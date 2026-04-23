"use server";

import { revalidatePath } from "next/cache";
import type { OrderStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { ensurePaidOrderArtifactsById } from "@/lib/payments";

const ALLOWED_STATUSES: OrderStatus[] = [
  "PENDING",
  "PAID",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "REFUNDED",
];

export async function updateOrderStatusAction(orderId: string, formData: FormData) {
  await requireAdmin();
  const status = String(formData.get("status") ?? "").trim() as OrderStatus;
  if (!ALLOWED_STATUSES.includes(status)) {
    throw new Error("Invalid order status.");
  }

  await db.order.update({
    where: { id: orderId },
    data: { status },
  });

  if (status === "PAID") {
    await ensurePaidOrderArtifactsById(orderId);
  }

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath("/admin/invoices");
  revalidatePath("/account/purchases");
  revalidatePath("/course/my-courses");
  revalidatePath(`/checkout/order/${orderId}`);
}
