"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { normalizeKEPhone } from "@/lib/phone";
import { createCourseOrder, initiatePaymentForOrder } from "@/lib/payments";

export async function placeCourseOrderAction(courseId: string, formData: FormData) {
  const user = await requireUser();
  const phoneRaw = String(formData.get("phone") ?? "").trim();
  const paymentMethodCode = String(formData.get("paymentMethodCode") ?? "").trim();

  if (!paymentMethodCode) throw new Error("Select a payment method.");

  const normalizedPhone = phoneRaw ? normalizeKEPhone(phoneRaw) : null;
  if (paymentMethodCode === "mpesa" && !normalizedPhone) {
    throw new Error("A valid Kenyan phone number is required for M-Pesa.");
  }

  if (normalizedPhone && !user.phone) {
    await db.user.update({ where: { id: user.id }, data: { phone: normalizedPhone } });
  }

  const result = await createCourseOrder({ user, courseId });
  if (result.alreadyOwned) {
    redirect(`/course/${result.course.slug}/learn`);
  }

  const { order, course } = result;
  if (!order) redirect(`/course/${course.slug}/learn`);

  const { redirectUrl } = await initiatePaymentForOrder({
    order,
    paymentMethodCode,
    payerName: user.name ?? course.title,
    payerEmail: user.email,
    payerPhone: normalizedPhone ?? user.phone ?? null,
  });

  if (redirectUrl) redirect(redirectUrl);
  redirect(`/checkout/order/${order.id}`);
}
