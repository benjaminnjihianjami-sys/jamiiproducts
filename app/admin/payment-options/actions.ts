"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import {
  PAYMENT_METHOD_CODES,
  type MpesaProviderConfig,
  type PesapalProviderConfig,
  updatePaymentMethodConfig,
} from "@/lib/payment-config";

function parseMode(value: FormDataEntryValue | null) {
  return value === "LIVE" ? "LIVE" : "SANDBOX";
}

function parseBoolean(value: FormDataEntryValue | null) {
  return value === "on";
}

function parseNumber(value: FormDataEntryValue | null, fallback: number) {
  const parsed = Number(value ?? fallback);
  return Number.isFinite(parsed) ? Math.round(parsed) : fallback;
}

export async function saveMpesaConfig(formData: FormData) {
  const admin = await requireAdmin();

  const config: MpesaProviderConfig = {
    consumerKey: String(formData.get("consumerKey") ?? "").trim(),
    consumerSecret: String(formData.get("consumerSecret") ?? "").trim(),
    shortcode: String(formData.get("shortcode") ?? "").trim(),
    passkey: String(formData.get("passkey") ?? "").trim(),
    callbackBaseUrl: String(formData.get("callbackBaseUrl") ?? "").trim() || undefined,
  };

  await updatePaymentMethodConfig({
    code: PAYMENT_METHOD_CODES.MPESA,
    actorUserId: admin.id,
    displayName: String(formData.get("displayName") ?? "M-Pesa STK Push").trim(),
    instructions: String(formData.get("instructions") ?? "").trim(),
    isEnabled: parseBoolean(formData.get("isEnabled")),
    sortOrder: parseNumber(formData.get("sortOrder"), 10),
    mode: parseMode(formData.get("mode")),
    config,
  });

  revalidatePath("/admin/payment-options");
}

export async function savePesapalConfig(formData: FormData) {
  const admin = await requireAdmin();

  const config: PesapalProviderConfig = {
    consumerKey: String(formData.get("consumerKey") ?? "").trim(),
    consumerSecret: String(formData.get("consumerSecret") ?? "").trim(),
    callbackBaseUrl: String(formData.get("callbackBaseUrl") ?? "").trim() || undefined,
    ipnId: String(formData.get("ipnId") ?? "").trim() || undefined,
  };

  await updatePaymentMethodConfig({
    code: PAYMENT_METHOD_CODES.PESAPAL,
    actorUserId: admin.id,
    displayName: String(formData.get("displayName") ?? "Card via Pesapal").trim(),
    instructions: String(formData.get("instructions") ?? "").trim(),
    isEnabled: parseBoolean(formData.get("isEnabled")),
    sortOrder: parseNumber(formData.get("sortOrder"), 20),
    mode: parseMode(formData.get("mode")),
    config,
  });

  revalidatePath("/admin/payment-options");
}
