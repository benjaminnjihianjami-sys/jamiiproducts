import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

const ALGORITHM = "aes-256-gcm";

function getMasterKey() {
  const raw = process.env.PAYMENT_CONFIG_MASTER_KEY;
  if (!raw) {
    throw new Error("PAYMENT_CONFIG_MASTER_KEY is missing");
  }
  return createHash("sha256").update(raw).digest();
}

export function encryptPaymentConfig<T>(value: T) {
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, getMasterKey(), iv);
  const plaintext = Buffer.from(JSON.stringify(value), "utf8");
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();

  return JSON.stringify({
    iv: iv.toString("base64"),
    tag: tag.toString("base64"),
    data: encrypted.toString("base64"),
  });
}

export function decryptPaymentConfig<T>(ciphertext: string | null | undefined): T | null {
  if (!ciphertext) return null;
  const parsed = JSON.parse(ciphertext) as { iv: string; tag: string; data: string };
  const decipher = createDecipheriv(ALGORITHM, getMasterKey(), Buffer.from(parsed.iv, "base64"));
  decipher.setAuthTag(Buffer.from(parsed.tag, "base64"));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(parsed.data, "base64")),
    decipher.final(),
  ]);
  return JSON.parse(decrypted.toString("utf8")) as T;
}
