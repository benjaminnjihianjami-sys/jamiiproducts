import { putObject, getSignedGetUrl, deleteObject, R2_BUCKET } from "@/lib/r2";

async function main() {
  const key = `_test/hello-${Date.now()}.txt`;
  const payload = "hello from jamii products R2 test";

  console.log(`bucket: ${R2_BUCKET}`);
  console.log(`PUT ${key}`);
  await putObject(key, payload, "text/plain");

  const url = await getSignedGetUrl(key, 60);
  console.log(`signed URL: ${url.slice(0, 90)}...`);

  const res = await fetch(url);
  const body = await res.text();
  console.log(`GET status=${res.status} body="${body}"`);
  if (body !== payload) throw new Error("mismatch");

  console.log(`DELETE ${key}`);
  await deleteObject(key);

  console.log("R2 OK");
}

main().catch((e) => {
  console.error("R2 FAILED:", e.message ?? e);
  process.exit(1);
});
