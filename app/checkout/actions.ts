"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { normalizeKEPhone } from "@/lib/phone";
import {
  createShopOrderFromCart,
  getOrderCheckoutContext,
  initiatePaymentForOrder,
} from "@/lib/payments";

export async function placeOrderAction(formData: FormData) {
  const user = await requireUser();

  const fullName = String(formData.get("fullName") ?? "").trim();
  const phoneRaw = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim() || null;
  const paymentMethodCode = String(formData.get("paymentMethodCode") ?? "").trim();

  if (!fullName || !phoneRaw || !address || !city) {
    throw new Error("Please fill shipping name, phone, address, and city.");
  }
  if (!paymentMethodCode) throw new Error("Select a payment method.");

  const phone = normalizeKEPhone(phoneRaw);
  if (!phone) throw new Error("Invalid Kenyan phone number (use 07... or 2547...).");

  if (!user.phone) {
    await db.user.update({ where: { id: user.id }, data: { phone } });
  }

  const order = await createShopOrderFromCart({
    user,
    fullName,
    phone,
    address,
    city,
    notes,
  });

  const { redirectUrl } = await initiatePaymentForOrder({
    order,
    paymentMethodCode,
    payerName: fullName,
    payerEmail: user.email,
    payerPhone: phone,
  });

  revalidatePath("/shop/cart");
  revalidatePath("/account/purchases");
  revalidatePath("/admin/orders");

  if (redirectUrl) {
    redirect(redirectUrl);
  }

  redirect(`/checkout/order/${order.id}`);
}

export async function retryPaymentAction(orderId: string) {
  const user = await requireUser();
  const order = await getOrderCheckoutContext(orderId, user.id);
  if (!order) throw new Error("Order not found.");
  if (order.status !== "PENDING") throw new Error("Order is no longer pending.");

  const latestPayment = order.payments[0];
  if (!latestPayment?.paymentMethodConfig) {
    throw new Error("No payment method is attached to this order.");
  }

  const shipping = (order.shippingAddress ?? {}) as {
    fullName?: string;
    phone?: string;
  };
  const payerPhone = shipping.phone ?? user.phone ?? null;
  if (!payerPhone) throw new Error("No phone number is available for retry.");

  const { redirectUrl } = await initiatePaymentForOrder({
    order,
    paymentMethodCode: latestPayment.paymentMethodConfig.code,
    payerName: shipping.fullName ?? user.name ?? "Jamii Customer",
    payerEmail: user.email,
    payerPhone,
  });

  revalidatePath(`/checkout/order/${order.id}`);
  revalidatePath("/admin/orders");

  if (redirectUrl) redirect(redirectUrl);
}
