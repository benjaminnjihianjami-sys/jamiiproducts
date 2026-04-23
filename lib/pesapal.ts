import { absoluteUrl } from "@/lib/site";
import type { PesapalProviderConfig } from "@/lib/payment-config";

type PesapalMode = "SANDBOX" | "LIVE";

function baseUrl(mode: PesapalMode) {
  return mode === "LIVE"
    ? "https://pay.pesapal.com/v3/api"
    : "https://cybqa.pesapal.com/pesapalv3/api";
}

let cachedToken: { cacheKey: string; token: string; expiresAt: number } | null = null;

async function getToken(config: PesapalProviderConfig, mode: PesapalMode) {
  const cacheKey = `${mode}:${config.consumerKey}`;
  if (cachedToken && cachedToken.cacheKey === cacheKey && Date.now() < cachedToken.expiresAt) {
    return cachedToken.token;
  }

  const response = await fetch(`${baseUrl(mode)}/Auth/RequestToken`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      consumer_key: config.consumerKey,
      consumer_secret: config.consumerSecret,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Pesapal auth failed: ${response.status} ${await response.text()}`);
  }

  const payload = (await response.json()) as { token: string; expiryDate?: string };
  const expiresAt = payload.expiryDate ? new Date(payload.expiryDate).getTime() : Date.now() + 240_000;
  cachedToken = {
    cacheKey,
    token: payload.token,
    expiresAt,
  };

  return payload.token;
}

async function authHeaders(config: PesapalProviderConfig, mode: PesapalMode) {
  const token = await getToken(config, mode);
  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function ensurePesapalIpn(config: PesapalProviderConfig, mode: PesapalMode) {
  if (config.ipnId) return config.ipnId;

  const response = await fetch(`${baseUrl(mode)}/URLSetup/RegisterIPN`, {
    method: "POST",
    headers: await authHeaders(config, mode),
    body: JSON.stringify({
      url: absoluteUrl("/api/pesapal/ipn"),
      ipn_notification_type: "GET",
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Pesapal IPN registration failed: ${response.status} ${await response.text()}`);
  }

  const payload = (await response.json()) as { ipn_id: string };
  return payload.ipn_id;
}

export async function submitPesapalOrder(args: {
  merchantReference: string;
  amountKES: number;
  description: string;
  customerEmail: string;
  customerFirstName: string;
  customerLastName?: string;
  callbackUrl: string;
  ipnId: string;
}, config: PesapalProviderConfig, mode: PesapalMode) {
  const response = await fetch(`${baseUrl(mode)}/Transactions/SubmitOrderRequest`, {
    method: "POST",
    headers: await authHeaders(config, mode),
    body: JSON.stringify({
      id: args.merchantReference,
      currency: "KES",
      amount: args.amountKES,
      description: args.description,
      callback_url: args.callbackUrl,
      notification_id: args.ipnId,
      billing_address: {
        email_address: args.customerEmail,
        phone_number: "",
        country_code: "KE",
        first_name: args.customerFirstName,
        middle_name: "",
        last_name: args.customerLastName ?? "",
        line_1: "",
        line_2: "",
        city: "",
        state: "",
        postal_code: "",
        zip_code: "",
      },
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Pesapal order submission failed: ${response.status} ${await response.text()}`);
  }

  return (await response.json()) as {
    order_tracking_id: string;
    merchant_reference: string;
    redirect_url: string;
    status: string;
  };
}

export async function getPesapalTransactionStatus(
  orderTrackingId: string,
  config: PesapalProviderConfig,
  mode: PesapalMode,
) {
  const response = await fetch(
    `${baseUrl(mode)}/Transactions/GetTransactionStatus?orderTrackingId=${encodeURIComponent(orderTrackingId)}`,
    {
      method: "GET",
      headers: await authHeaders(config, mode),
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Pesapal status fetch failed: ${response.status} ${await response.text()}`);
  }

  return (await response.json()) as {
    payment_method?: string;
    amount?: number;
    created_date?: string;
    confirmation_code?: string;
    payment_status_description?: string;
    description?: string;
    message?: string;
    payment_account?: string;
    merchant_reference?: string;
    currency?: string;
    status_code?: number;
  };
}
