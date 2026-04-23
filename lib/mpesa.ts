import type { MpesaProviderConfig } from "@/lib/payment-config";

type Env = "sandbox" | "production";

function baseUrl(env: Env) {
  return env === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";
}

let cachedToken: { cacheKey: string; value: string; expiresAt: number } | null = null;

async function getAccessToken(config: MpesaProviderConfig, env: Env): Promise<string> {
  const cacheKey = `${env}:${config.consumerKey}`;
  if (
    cachedToken &&
    cachedToken.cacheKey === cacheKey &&
    Date.now() < cachedToken.expiresAt - 30_000
  ) {
    return cachedToken.value;
  }

  if (!config.consumerKey || !config.consumerSecret) {
    throw new Error("M-Pesa consumer key / secret missing");
  }

  const creds = Buffer.from(`${config.consumerKey}:${config.consumerSecret}`).toString("base64");
  const res = await fetch(`${baseUrl(env)}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${creds}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`M-Pesa token fetch failed: ${res.status}`);
  const json = (await res.json()) as { access_token: string; expires_in: string };
  cachedToken = {
    cacheKey,
    value: json.access_token,
    expiresAt: Date.now() + Number(json.expires_in) * 1000,
  };
  return json.access_token;
}

function stkPassword(shortcode: string, passkey: string, timestamp: string) {
  return Buffer.from(`${shortcode}${passkey}${timestamp}`).toString("base64");
}

function timestamp() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(
    d.getMinutes(),
  )}${p(d.getSeconds())}`;
}

export type StkPushArgs = {
  phone: string;
  amountKES: number;
  accountRef: string;
  description: string;
  callbackUrl: string;
};

export type StkPushResponse = {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResponseCode: string;
  ResponseDescription: string;
  CustomerMessage: string;
};

export async function stkPush(
  args: StkPushArgs,
  config: MpesaProviderConfig,
  env: Env,
): Promise<StkPushResponse> {
  const token = await getAccessToken(config, env);
  const ts = timestamp();

  if (!config.shortcode || !config.passkey) {
    throw new Error("M-Pesa shortcode / passkey missing");
  }

  const res = await fetch(`${baseUrl(env)}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      BusinessShortCode: config.shortcode,
      Password: stkPassword(config.shortcode, config.passkey, ts),
      Timestamp: ts,
      TransactionType: "CustomerPayBillOnline",
      Amount: Math.round(args.amountKES),
      PartyA: args.phone,
      PartyB: config.shortcode,
      PhoneNumber: args.phone,
      CallBackURL: args.callbackUrl,
      AccountReference: args.accountRef,
      TransactionDesc: args.description,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`STK push failed: ${res.status} ${await res.text()}`);
  }

  return (await res.json()) as StkPushResponse;
}
