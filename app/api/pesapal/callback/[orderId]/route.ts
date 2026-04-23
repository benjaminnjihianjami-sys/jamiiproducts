import { NextResponse } from "next/server";
import { syncPesapalPaymentByTrackingId } from "@/lib/payments";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ orderId: string }> },
) {
  const url = new URL(req.url);
  const { orderId } = await params;
  const orderTrackingId = url.searchParams.get("OrderTrackingId");
  const orderMerchantReference = url.searchParams.get("OrderMerchantReference");
  const orderNotificationType = url.searchParams.get("OrderNotificationType");

  if (orderTrackingId) {
    await syncPesapalPaymentByTrackingId({
      orderTrackingId,
      expectedMerchantReference: orderMerchantReference,
      expectedNotificationType: orderNotificationType,
      expectedOrderId: orderId,
      source: "CALLBACK",
    }).catch((error) => {
      console.error("Pesapal callback sync failed", error);
    });
  }

  return NextResponse.redirect(new URL(`/checkout/order/${orderId}`, req.url));
}
