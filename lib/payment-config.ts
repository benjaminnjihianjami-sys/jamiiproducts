import type {
  PaymentConfigMode,
  PaymentMethodConfig,
  PaymentMethodType,
  PaymentProvider,
} from "@prisma/client";
import { db } from "@/lib/db";
import { encryptPaymentConfig, decryptPaymentConfig } from "@/lib/payment-config-crypto";

export const PAYMENT_METHOD_CODES = {
  MPESA: "mpesa",
  PESAPAL: "pesapal",
} as const;

export type MpesaProviderConfig = {
  consumerKey: string;
  consumerSecret: string;
  shortcode: string;
  passkey: string;
  callbackBaseUrl?: string;
};

export type PesapalProviderConfig = {
  consumerKey: string;
  consumerSecret: string;
  callbackBaseUrl?: string;
  ipnId?: string;
};

export type PaymentConfigPayload = MpesaProviderConfig | PesapalProviderConfig;

const DEFAULT_PAYMENT_METHODS: Array<{
  code: string;
  provider: PaymentProvider;
  methodType: PaymentMethodType;
  displayName: string;
  instructions: string;
  sortOrder: number;
}> = [
  {
    code: PAYMENT_METHOD_CODES.MPESA,
    provider: "MPESA",
    methodType: "MOBILE_MONEY",
    displayName: "M-Pesa STK Push",
    instructions: "Prompt the customer on their Safaricom phone to authorize payment.",
    sortOrder: 10,
  },
  {
    code: PAYMENT_METHOD_CODES.PESAPAL,
    provider: "PESAPAL",
    methodType: "CARD",
    displayName: "Card via Pesapal",
    instructions: "Redirect the customer to Pesapal hosted checkout for secure card payment.",
    sortOrder: 20,
  },
];

export async function ensurePaymentMethodConfigs() {
  await Promise.all(
    DEFAULT_PAYMENT_METHODS.map((method) =>
      db.paymentMethodConfig.upsert({
        where: { code: method.code },
        update: {
          provider: method.provider,
          methodType: method.methodType,
          displayName: method.displayName,
          instructions: method.instructions,
          sortOrder: method.sortOrder,
        },
        create: {
          code: method.code,
          provider: method.provider,
          methodType: method.methodType,
          displayName: method.displayName,
          instructions: method.instructions,
          sortOrder: method.sortOrder,
        },
      }),
    ),
  );
}

export async function listPaymentMethodConfigsForAdmin() {
  await ensurePaymentMethodConfigs();
  const methods = await db.paymentMethodConfig.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return methods.map((method) => ({
    ...method,
    decryptedConfig: decryptPaymentConfig<PaymentConfigPayload>(method.configCiphertext),
  }));
}

export async function listEnabledPaymentMethods() {
  await ensurePaymentMethodConfigs();
  return db.paymentMethodConfig.findMany({
    where: { isEnabled: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
}

export async function getPaymentMethodByCode(code: string) {
  await ensurePaymentMethodConfigs();
  const method = await db.paymentMethodConfig.findUnique({ where: { code } });
  if (!method) return null;
  return {
    ...method,
    decryptedConfig: decryptPaymentConfig<PaymentConfigPayload>(method.configCiphertext),
  };
}

export async function updatePaymentMethodConfig(input: {
  code: string;
  actorUserId: string;
  displayName: string;
  instructions: string;
  isEnabled: boolean;
  sortOrder: number;
  mode: PaymentConfigMode;
  config: PaymentConfigPayload;
}) {
  const method = await db.paymentMethodConfig.update({
    where: { code: input.code },
    data: {
      displayName: input.displayName,
      instructions: input.instructions,
      isEnabled: input.isEnabled,
      sortOrder: input.sortOrder,
      mode: input.mode,
      configCiphertext: encryptPaymentConfig(input.config),
      configMeta: buildConfigMeta(input.code, input.config),
    },
  });

  await db.adminConfigAudit.create({
    data: {
      actorUserId: input.actorUserId,
      entityType: "PaymentMethodConfig",
      entityId: method.id,
      action: "UPDATED",
      summary: `Updated ${method.displayName}`,
      payload: {
        code: method.code,
        mode: method.mode,
        isEnabled: method.isEnabled,
        sortOrder: method.sortOrder,
      },
    },
  });

  return method;
}

export async function persistPaymentMethodConfig(input: {
  id: string;
  code: string;
  config: PaymentConfigPayload;
}) {
  return db.paymentMethodConfig.update({
    where: { id: input.id },
    data: {
      configCiphertext: encryptPaymentConfig(input.config),
      configMeta: buildConfigMeta(input.code, input.config),
    },
  });
}

export function buildConfigMeta(code: string, config: PaymentConfigPayload) {
  if (code === PAYMENT_METHOD_CODES.MPESA) {
    const mpesa = config as MpesaProviderConfig;
    return {
      shortcode: mpesa.shortcode,
      callbackBaseUrl: mpesa.callbackBaseUrl ?? null,
      lastUpdatedAt: new Date().toISOString(),
    };
  }

  const pesapal = config as PesapalProviderConfig;
  return {
    callbackBaseUrl: pesapal.callbackBaseUrl ?? null,
    ipnId: pesapal.ipnId ?? null,
    lastUpdatedAt: new Date().toISOString(),
  };
}

export function paymentMethodLabel(method: Pick<PaymentMethodConfig, "displayName" | "methodType">) {
  return method.methodType === "CARD" ? `${method.displayName} (Visa / Mastercard)` : method.displayName;
}
