import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const accountId = process.env.R2_ACCOUNT_ID;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;

export const R2_BUCKET = process.env.R2_BUCKET ?? "jamii-media";
export const R2_PUBLIC_BASE = process.env.R2_PUBLIC_BASE ?? ""; // e.g. https://cdn.jamiiproducts.com

export const r2 = new S3Client({
  region: "auto",
  endpoint: accountId ? `https://${accountId}.r2.cloudflarestorage.com` : undefined,
  credentials:
    accessKeyId && secretAccessKey ? { accessKeyId, secretAccessKey } : undefined,
});

export async function putObject(key: string, body: Buffer | Uint8Array | string, contentType?: string) {
  return r2.send(
    new PutObjectCommand({ Bucket: R2_BUCKET, Key: key, Body: body, ContentType: contentType }),
  );
}

export async function deleteObject(key: string) {
  return r2.send(new DeleteObjectCommand({ Bucket: R2_BUCKET, Key: key }));
}

export function getSignedGetUrl(key: string, expiresInSec = 60 * 5) {
  return getSignedUrl(r2, new GetObjectCommand({ Bucket: R2_BUCKET, Key: key }), {
    expiresIn: expiresInSec,
  });
}

export function getSignedPutUrl(key: string, contentType: string, expiresInSec = 60 * 5) {
  return getSignedUrl(
    r2,
    new PutObjectCommand({ Bucket: R2_BUCKET, Key: key, ContentType: contentType }),
    { expiresIn: expiresInSec },
  );
}

export function publicUrl(key: string) {
  if (!R2_PUBLIC_BASE) return ""; // caller should fall back to signed URL
  return `${R2_PUBLIC_BASE.replace(/\/$/, "")}/${key}`;
}
