"use server";

import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import { db } from "./db";
import { getCurrentUser } from "./auth";

const GUEST_COOKIE = "sid";

async function getOrCreateGuestSessionId(create: boolean): Promise<string | null> {
  const jar = await cookies();
  const existing = jar.get(GUEST_COOKIE)?.value;
  if (existing) return existing;
  if (!create) return null;
  const sid = randomUUID();
  jar.set(GUEST_COOKIE, sid, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    // When the root domain is configured, scope to .jamiiproducts.com so
    // the cookie is shared across shop.* and other subdomains.
    domain:
      process.env.NEXT_PUBLIC_ROOT_DOMAIN && process.env.NEXT_PUBLIC_ROOT_DOMAIN !== "localhost"
        ? `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`
        : undefined,
    maxAge: 60 * 60 * 24 * 30,
  });
  return sid;
}

/** Returns the cart for the current user or (guest) session, creating one if needed. */
export async function getActiveCart(opts: { createIfMissing?: boolean } = {}) {
  const { createIfMissing = true } = opts;
  const user = await getCurrentUser();

  if (user) {
    const existing = await db.cart.findFirst({
      where: { userId: user.id },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
    });
    if (existing || !createIfMissing) return existing;
    return db.cart.create({
      data: { userId: user.id },
      include: { items: { include: { product: true } } },
    });
  }

  const sid = await getOrCreateGuestSessionId(createIfMissing);
  if (!sid) return null;
  const existing = await db.cart.findUnique({
    where: { sessionId: sid },
    include: { items: { include: { product: true } } },
  });
  if (existing || !createIfMissing) return existing;
  return db.cart.create({
    data: { sessionId: sid },
    include: { items: { include: { product: true } } },
  });
}

export async function addToCart(productId: string, qty = 1) {
  const cart = await getActiveCart({ createIfMissing: true });
  if (!cart) throw new Error("cart unavailable");
  await db.cartItem.upsert({
    where: { cartId_productId: { cartId: cart.id, productId } },
    update: { qty: { increment: qty } },
    create: { cartId: cart.id, productId, qty },
  });
}

export async function updateQty(productId: string, qty: number) {
  const cart = await getActiveCart({ createIfMissing: false });
  if (!cart) return;
  if (qty <= 0) {
    await db.cartItem.delete({ where: { cartId_productId: { cartId: cart.id, productId } } });
  } else {
    await db.cartItem.update({
      where: { cartId_productId: { cartId: cart.id, productId } },
      data: { qty },
    });
  }
}

/** Merge the guest cart (by sessionId cookie) into the signed-in user's cart. */
export async function mergeGuestCart(userId: string) {
  const jar = await cookies();
  const sid = jar.get(GUEST_COOKIE)?.value;
  if (!sid) return;

  const guest = await db.cart.findUnique({ where: { sessionId: sid }, include: { items: true } });
  if (!guest) return;

  const user =
    (await db.cart.findFirst({ where: { userId } })) ??
    (await db.cart.create({ data: { userId } }));

  await db.$transaction(
    guest.items.map((it) =>
      db.cartItem.upsert({
        where: { cartId_productId: { cartId: user.id, productId: it.productId } },
        update: { qty: { increment: it.qty } },
        create: { cartId: user.id, productId: it.productId, qty: it.qty },
      }),
    ),
  );

  await db.cart.delete({ where: { id: guest.id } });
  jar.delete(GUEST_COOKIE);
}
