import type {
  Order,
  OrderKind,
  PaymentStatus,
  User,
} from "@prisma/client";
import { db } from "@/lib/db";
import {
  getPaymentMethodByCode,
  listEnabledPaymentMethods,
  persistPaymentMethodConfig,
  type MpesaProviderConfig,
  type PesapalProviderConfig,
  type PaymentConfigPayload,
} from "@/lib/payment-config";
import { ensureInvoiceForOrder } from "@/lib/invoices";
import { stkPush } from "@/lib/mpesa";
import { ensurePesapalIpn, getPesapalTransactionStatus, submitPesapalOrder } from "@/lib/pesapal";
import { siteConfig } from "@/lib/site";

function generateOrderNumber(kind: OrderKind) {
  const prefix = kind === "COURSE" ? "JC" : "JP";
  const stamp = Date.now().toString().slice(-8);
  const rand = Math.random().toString(36).slice(-3).toUpperCase();
  return `${prefix}-${stamp}${rand}`;
}

function callbackBaseUrl(config: PaymentConfigPayload | null) {
  if (config && "callbackBaseUrl" in config && config.callbackBaseUrl) {
    return config.callbackBaseUrl.replace(/\/+$/, "");
  }
  return siteConfig.url.replace(/\/+$/, "");
}

function buildAbsoluteFromBase(baseUrl: string, path: string) {
  return new URL(path, `${baseUrl}/`).toString();
}

async function logPaymentEvent(paymentId: string, eventType: string, input: {
  status?: PaymentStatus;
  message?: string;
  payload?: object | null;
}) {
  await db.paymentEvent.create({
    data: {
      paymentId,
      eventType,
      status: input.status,
      message: input.message,
      payload: input.payload ?? undefined,
    },
  });
}

async function markCourseEnrollments(orderId: string) {
  const order = await db.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order || order.kind !== "COURSE") return;

  const courseIds = order.items
    .map((item) => item.courseId)
    .filter((value): value is string => typeof value === "string");

  for (const courseId of courseIds) {
    await db.enrollment.upsert({
      where: { userId_courseId: { userId: order.userId, courseId } },
      update: { orderId: order.id },
      create: {
        userId: order.userId,
        courseId,
        orderId: order.id,
      },
    });
  }
}

async function ensurePaidOrderArtifacts(orderId: string, kind: OrderKind) {
  if (kind === "COURSE") {
    await markCourseEnrollments(orderId);
  }

  try {
    await ensureInvoiceForOrder(orderId);
  } catch (error) {
    console.error(`Invoice generation failed for order ${orderId}`, error);
  }
}

async function rejectPesapalNotification(input: {
  paymentId?: string;
  reason: string;
  payload?: object | null;
}) {
  if (input.paymentId) {
    await logPaymentEvent(input.paymentId, "PESAPAL_NOTIFICATION_REJECTED", {
      message: input.reason,
      payload: input.payload,
    });
  }

  throw new Error(input.reason);
}

export async function finalizePayment(input: {
  paymentId: string;
  status: PaymentStatus;
  providerPayload?: object | null;
  providerResponse?: object | null;
  gatewayReceipt?: string | null;
  failureReason?: string | null;
}) {
  const payment = await db.payment.update({
    where: { id: input.paymentId },
    data: {
      status: input.status,
      gatewayReceipt: input.gatewayReceipt ?? undefined,
      failureReason: input.failureReason ?? undefined,
      providerPayload: input.providerPayload ?? undefined,
      providerResponse: input.providerResponse ?? undefined,
    },
    include: { order: true },
  });

  await logPaymentEvent(payment.id, "STATUS_UPDATE", {
    status: input.status,
    message: input.failureReason ?? undefined,
    payload: input.providerResponse ?? input.providerPayload ?? undefined,
  });

  if (input.status === "SUCCESS") {
    await db.order.update({
      where: { id: payment.orderId },
      data: { status: "PAID" },
    });
    await ensurePaidOrderArtifacts(payment.orderId, payment.order.kind);
  } else if (["FAILED", "TIMEOUT", "CANCELLED"].includes(input.status)) {
    await db.order.update({
      where: { id: payment.orderId },
      data: { status: "PENDING" },
    });
  }

  return payment;
}

export async function createShopOrderFromCart(input: {
  user: User;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  notes?: string | null;
}) {
  const cart = await db.cart.findFirst({
    where: { userId: input.user.id },
    orderBy: { createdAt: "desc" },
    include: { items: { include: { product: true } } },
  });
  if (!cart || cart.items.length === 0) throw new Error("Your cart is empty.");

  const totalKES = cart.items.reduce((total, item) => total + item.product.priceKES * item.qty, 0);
  if (totalKES <= 0) throw new Error("Invalid total.");

  const order = await db.order.create({
    data: {
      number: generateOrderNumber("SHOP"),
      userId: input.user.id,
      kind: "SHOP",
      status: "PENDING",
      totalKES,
      shippingAddress: {
        fullName: input.fullName,
        phone: input.phone,
        address: input.address,
        city: input.city,
        notes: input.notes ?? null,
      },
      items: {
        create: cart.items.map((item) => ({
          productId: item.productId,
          titleAtPurchase: item.product.name,
          priceAtPurchase: item.product.priceKES,
          qty: item.qty,
        })),
      },
    },
  });

  await db.cartItem.deleteMany({ where: { cartId: cart.id } });
  return order;
}

export async function createCourseOrder(input: {
  user: User;
  courseId: string;
}) {
  const course = await db.course.findUnique({ where: { id: input.courseId } });
  if (!course || !course.isPublished) throw new Error("Course not available.");

  const existing = await db.enrollment.findUnique({
    where: { userId_courseId: { userId: input.user.id, courseId: input.courseId } },
  });
  if (existing) {
    return { order: null, course, alreadyOwned: true as const };
  }

  const order = await db.order.create({
    data: {
      number: generateOrderNumber("COURSE"),
      userId: input.user.id,
      kind: "COURSE",
      status: "PENDING",
      totalKES: course.priceKES,
      items: {
        create: [
          {
            courseId: course.id,
            titleAtPurchase: course.title,
            priceAtPurchase: course.priceKES,
            qty: 1,
          },
        ],
      },
    },
  });

  return { order, course, alreadyOwned: false as const };
}

export async function initiatePaymentForOrder(input: {
  order: Order;
  paymentMethodCode: string;
  payerName?: string | null;
  payerEmail?: string | null;
  payerPhone?: string | null;
}) {
  const method = await getPaymentMethodByCode(input.paymentMethodCode);
  if (!method || !method.isEnabled || !method.decryptedConfig) {
    throw new Error("Payment method is not available.");
  }

  const payment = await db.payment.create({
    data: {
      orderId: input.order.id,
      paymentMethodConfigId: method.id,
      provider: method.provider,
      methodType: method.methodType,
      status: "INITIATED",
      amountKES: input.order.totalKES,
      displayName: method.displayName,
      payerName: input.payerName ?? null,
      payerEmail: input.payerEmail ?? null,
      payerPhone: input.payerPhone ?? null,
      merchantReference: input.order.number,
    },
  });

  await logPaymentEvent(payment.id, "PAYMENT_CREATED", {
    status: "INITIATED",
    payload: { paymentMethodCode: input.paymentMethodCode, orderNumber: input.order.number },
  });

  if (method.provider === "MPESA") {
    const config = method.decryptedConfig as MpesaProviderConfig;
    const mode = method.mode === "LIVE" ? "production" : "sandbox";
    const callbackUrl = buildAbsoluteFromBase(
      callbackBaseUrl(config),
      "/api/mpesa/callback",
    );
    const res = await stkPush(
      {
        phone: input.payerPhone ?? "",
        amountKES: input.order.totalKES,
        accountRef: input.order.number,
        description: `Jamii order ${input.order.number}`,
        callbackUrl,
      },
      config,
      mode,
    );

    const updated = await db.payment.update({
      where: { id: payment.id },
      data: {
        status: "PENDING",
        gatewayRequestId: res.MerchantRequestID,
        gatewayTrackingId: res.CheckoutRequestID,
        providerResponse: res,
      },
    });

    await logPaymentEvent(payment.id, "MPESA_STK_PUSH_INITIATED", {
      status: "PENDING",
      payload: res,
    });

    return { payment: updated, redirectUrl: null };
  }

  const config = method.decryptedConfig as PesapalProviderConfig;
  const mode = method.mode;
  const ipnId = await ensurePesapalIpn(config, mode);
  if (!config.ipnId) {
    await persistPaymentMethodConfig({
      id: method.id,
      code: method.code,
      config: {
        ...config,
        ipnId,
      },
    });
  }
  const callbackUrl = buildAbsoluteFromBase(
    callbackBaseUrl(config),
    `/api/pesapal/callback/${input.order.id}`,
  );
  const submit = await submitPesapalOrder(
    {
      merchantReference: input.order.number,
      amountKES: input.order.totalKES,
      description: `Jamii order ${input.order.number}`,
      customerEmail: input.payerEmail ?? "customer@jamiiproducts.co.ke",
      customerFirstName: input.payerName?.split(" ")[0] ?? "Jamii",
      customerLastName: input.payerName?.split(" ").slice(1).join(" ") || undefined,
      callbackUrl,
      ipnId,
    },
    { ...config, ipnId },
    mode,
  );

  const updated = await db.payment.update({
    where: { id: payment.id },
    data: {
      status: "REDIRECT_REQUIRED",
      gatewayTrackingId: submit.order_tracking_id,
      redirectUrl: submit.redirect_url,
      providerResponse: submit,
    },
  });

  await logPaymentEvent(payment.id, "PESAPAL_ORDER_SUBMITTED", {
    status: "REDIRECT_REQUIRED",
    payload: submit,
  });

  return { payment: updated, redirectUrl: submit.redirect_url };
}

type PesapalSyncInput = {
  orderTrackingId: string;
  expectedMerchantReference?: string | null;
  expectedOrderId?: string | null;
  expectedNotificationType?: string | null;
  source?: "CALLBACK" | "IPN" | "MANUAL";
};

export async function syncPesapalPaymentByTrackingId(input: PesapalSyncInput | string) {
  const request =
    typeof input === "string"
      ? { orderTrackingId: input, source: "MANUAL" as const }
      : { source: "MANUAL" as const, ...input };

  const payment = await db.payment.findFirst({
    where: { provider: "PESAPAL", gatewayTrackingId: request.orderTrackingId },
    include: { paymentMethodConfig: true, order: true },
  });
  if (!payment || !payment.paymentMethodConfig?.configCiphertext) return null;

  if (request.expectedNotificationType) {
    const expectedType = request.source === "IPN" ? "IPNCHANGE" : "CALLBACKURL";
    if (request.expectedNotificationType.toUpperCase() !== expectedType) {
      await rejectPesapalNotification({
        paymentId: payment.id,
        reason: `Unexpected Pesapal notification type: ${request.expectedNotificationType}`,
        payload: {
          expectedType,
          orderTrackingId: request.orderTrackingId,
        },
      });
    }
  }

  if (request.expectedOrderId && payment.orderId !== request.expectedOrderId) {
    await rejectPesapalNotification({
      paymentId: payment.id,
      reason: "Pesapal callback order mismatch.",
      payload: {
        expectedOrderId: request.expectedOrderId,
        actualOrderId: payment.orderId,
        orderTrackingId: request.orderTrackingId,
      },
    });
  }

  if (
    request.expectedMerchantReference &&
    payment.merchantReference !== request.expectedMerchantReference
  ) {
    await rejectPesapalNotification({
      paymentId: payment.id,
      reason: "Pesapal merchant reference mismatch.",
      payload: {
        expectedMerchantReference: request.expectedMerchantReference,
        actualMerchantReference: payment.merchantReference,
        orderTrackingId: request.orderTrackingId,
      },
    });
  }

  const config = (await getPaymentMethodByCode(payment.paymentMethodConfig.code))?.decryptedConfig as
    | PesapalProviderConfig
    | undefined;
  if (!config) return null;

  const status = await getPesapalTransactionStatus(
    request.orderTrackingId,
    config,
    payment.paymentMethodConfig.mode,
  );

  if (status.merchant_reference && status.merchant_reference !== payment.merchantReference) {
    await rejectPesapalNotification({
      paymentId: payment.id,
      reason: "Pesapal status merchant reference mismatch.",
      payload: {
        expectedMerchantReference: payment.merchantReference,
        actualMerchantReference: status.merchant_reference,
        orderTrackingId: request.orderTrackingId,
      },
    });
  }

  if (typeof status.amount === "number" && Math.round(status.amount) !== payment.amountKES) {
    await rejectPesapalNotification({
      paymentId: payment.id,
      reason: "Pesapal status amount mismatch.",
      payload: {
        expectedAmountKES: payment.amountKES,
        actualAmountKES: status.amount,
        orderTrackingId: request.orderTrackingId,
      },
    });
  }

  if (status.currency && status.currency.toUpperCase() !== payment.currency.toUpperCase()) {
    await rejectPesapalNotification({
      paymentId: payment.id,
      reason: "Pesapal status currency mismatch.",
      payload: {
        expectedCurrency: payment.currency,
        actualCurrency: status.currency,
        orderTrackingId: request.orderTrackingId,
      },
    });
  }

  const description = (status.payment_status_description ?? "").toUpperCase();
  if (description === "COMPLETED") {
    return finalizePayment({
      paymentId: payment.id,
      status: "SUCCESS",
      providerResponse: status,
      gatewayReceipt: status.confirmation_code ?? null,
    });
  }

  if (description === "FAILED" || description === "INVALID" || description === "REVERSED") {
    return finalizePayment({
      paymentId: payment.id,
      status: description === "REVERSED" ? "REFUNDED" : "FAILED",
      providerResponse: status,
      gatewayReceipt: status.confirmation_code ?? null,
      failureReason: status.description ?? status.message ?? "Payment failed",
    });
  }

  await db.payment.update({
    where: { id: payment.id },
    data: {
      status: "PENDING",
      providerResponse: status,
    },
  });
  await logPaymentEvent(payment.id, "PESAPAL_STATUS_SYNC", {
    status: "PENDING",
    payload: {
      ...status,
      source: request.source,
    },
  });
  return payment;
}

export async function getOrderCheckoutContext(orderId: string, userId: string) {
  const order = await db.order.findUnique({
    where: { id: orderId },
    include: {
      items: { include: { product: true, course: true } },
      invoice: true,
      payments: {
        orderBy: { createdAt: "desc" },
        include: { paymentMethodConfig: true, events: { orderBy: { createdAt: "desc" } } },
      },
    },
  });
  if (!order || order.userId !== userId) return null;
  return order;
}

export async function getAvailableCheckoutPaymentMethods() {
  return listEnabledPaymentMethods();
}

export async function ensurePaidOrderArtifactsById(orderId: string) {
  const order = await db.order.findUnique({
    where: { id: orderId },
    select: { id: true, kind: true, status: true },
  });
  if (!order || order.status !== "PAID") return null;

  await ensurePaidOrderArtifacts(order.id, order.kind);
  return order;
}
