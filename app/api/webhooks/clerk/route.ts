import { Webhook } from "svix";
import { headers } from "next/headers";
import { db } from "@/lib/db";

type ClerkUserPayload = {
  id: string;
  email_addresses: { id: string; email_address: string }[];
  primary_email_address_id: string | null;
  first_name: string | null;
  last_name: string | null;
  phone_numbers: { phone_number: string }[];
  public_metadata?: { role?: string };
};

type ClerkEvent =
  | { type: "user.created" | "user.updated"; data: ClerkUserPayload }
  | { type: "user.deleted"; data: { id: string; deleted: boolean } };

export async function POST(req: Request) {
  const secret = process.env.CLERK_WEBHOOK_SIGNING_SECRET;
  if (!secret) return new Response("missing webhook secret", { status: 500 });

  const h = await headers();
  const svixId = h.get("svix-id");
  const svixTs = h.get("svix-timestamp");
  const svixSig = h.get("svix-signature");
  if (!svixId || !svixTs || !svixSig) return new Response("missing svix headers", { status: 400 });

  const body = await req.text();
  const wh = new Webhook(secret);

  let evt: ClerkEvent;
  try {
    evt = wh.verify(body, {
      "svix-id": svixId,
      "svix-timestamp": svixTs,
      "svix-signature": svixSig,
    }) as ClerkEvent;
  } catch {
    return new Response("invalid signature", { status: 400 });
  }

  if (evt.type === "user.created" || evt.type === "user.updated") {
    const u = evt.data;
    const email =
      u.email_addresses.find((e) => e.id === u.primary_email_address_id)?.email_address ??
      u.email_addresses[0]?.email_address;
    if (!email) return new Response("no email", { status: 400 });

    await db.user.upsert({
      where: { id: u.id },
      update: {
        email,
        name: [u.first_name, u.last_name].filter(Boolean).join(" ") || null,
        phone: u.phone_numbers[0]?.phone_number ?? null,
        role: u.public_metadata?.role === "admin" ? "ADMIN" : "USER",
      },
      create: {
        id: u.id,
        email,
        name: [u.first_name, u.last_name].filter(Boolean).join(" ") || null,
        phone: u.phone_numbers[0]?.phone_number ?? null,
        role: u.public_metadata?.role === "admin" ? "ADMIN" : "USER",
      },
    });
  } else if (evt.type === "user.deleted") {
    await db.user.delete({ where: { id: evt.data.id } }).catch(() => {});
  }

  return new Response("ok", { status: 200 });
}
