import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { finalizePayment } from "@/lib/payments";

type DarajaCallback = {
  Body: {
    stkCallback: {
      MerchantRequestID: string;
      CheckoutRequestID: string;
      ResultCode: number;
      ResultDesc: string;
      CallbackMetadata?: {
        Item: Array<{ Name: string; Value: string | number }>;
      };
    };
  };
};

export async function POST(req: Request) {
  let payload: DarajaCallback;
  try {
    payload = (await req.json()) as DarajaCallback;
  } catch {
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Invalid JSON" });
  }

  const cb = payload?.Body?.stkCallback;
  if (!cb?.CheckoutRequestID) {
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Missing CheckoutRequestID" });
  }

  const payment = await db.payment.findFirst({
    where: { provider: "MPESA", gatewayTrackingId: cb.CheckoutRequestID },
  });

  const legacy = await db.mpesaTransaction.findUnique({
    where: { checkoutRequestId: cb.CheckoutRequestID },
  });

  const metadata = cb.CallbackMetadata?.Item ?? [];
  const receipt = metadata.find((item) => item.Name === "MpesaReceiptNumber")?.Value;
  const ok = cb.ResultCode === 0;

  if (payment) {
    await finalizePayment({
      paymentId: payment.id,
      status: ok ? "SUCCESS" : "FAILED",
      gatewayReceipt: typeof receipt === "string" ? receipt : null,
      providerPayload: payload as unknown as object,
      providerResponse: {
        merchantRequestId: cb.MerchantRequestID,
        checkoutRequestId: cb.CheckoutRequestID,
        resultCode: cb.ResultCode,
        resultDescription: cb.ResultDesc,
      },
      failureReason: ok ? null : cb.ResultDesc,
    });
  }

  if (legacy) {
    await db.$transaction([
      db.mpesaTransaction.update({
        where: { id: legacy.id },
        data: {
          resultCode: cb.ResultCode,
          mpesaReceipt: typeof receipt === "string" ? receipt : null,
          rawCallback: payload as unknown as object,
          status: ok ? "SUCCESS" : "FAILED",
        },
      }),
      db.order.update({
        where: { id: legacy.orderId },
        data: { status: ok ? "PAID" : "PENDING" },
      }),
    ]);
  }

  return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
}

export async function GET() {
  return NextResponse.json({ ok: false, hint: "M-Pesa callback endpoint (POST only)" });
}
