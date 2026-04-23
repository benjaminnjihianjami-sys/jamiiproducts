import { NextResponse } from "next/server";
import { syncPesapalPaymentByTrackingId } from "@/lib/payments";

async function handleNotification(req: Request) {
  const url = new URL(req.url);
  let orderTrackingId = url.searchParams.get("OrderTrackingId");
  let orderMerchantReference = url.searchParams.get("OrderMerchantReference");
  let orderNotificationType = url.searchParams.get("OrderNotificationType");

  if (!orderTrackingId && req.method === "POST") {
    const body = (await req.json().catch(() => null)) as
      | {
          OrderTrackingId?: string;
          orderTrackingId?: string;
          OrderMerchantReference?: string;
          orderMerchantReference?: string;
          OrderNotificationType?: string;
          orderNotificationType?: string;
        }
      | null;
    orderTrackingId = body?.OrderTrackingId ?? body?.orderTrackingId ?? null;
    orderMerchantReference =
      body?.OrderMerchantReference ?? body?.orderMerchantReference ?? orderMerchantReference;
    orderNotificationType =
      body?.OrderNotificationType ?? body?.orderNotificationType ?? orderNotificationType;
  }

  if (orderTrackingId) {
    try {
      await syncPesapalPaymentByTrackingId({
        orderTrackingId,
        expectedMerchantReference: orderMerchantReference,
        expectedNotificationType: orderNotificationType,
        source: "IPN",
      });
    } catch (error) {
      console.error("Pesapal IPN sync failed", error);
      return NextResponse.json({ ok: false }, { status: 400 });
    }
  }

  return NextResponse.json({ ok: true });
}

export async function GET(req: Request) {
  return handleNotification(req);
}

export async function POST(req: Request) {
  return handleNotification(req);
}
