"use server";

import { revalidatePath } from "next/cache";
import { addToCart, getActiveCart, updateQty } from "@/lib/cart";

export async function setCartItemQuantityAction(productId: string, nextQty: number) {
  const qty = Math.max(0, Math.round(Number(nextQty) || 0));
  const cart = await getActiveCart({ createIfMissing: qty > 0 });
  const currentQty = cart?.items.find((item) => item.productId === productId)?.qty ?? 0;

  if (qty === currentQty) return;

  if (qty <= 0) {
    if (currentQty > 0) {
      await updateQty(productId, 0);
    }
  } else if (currentQty > 0) {
    await updateQty(productId, qty);
  } else {
    await addToCart(productId, qty);
  }

  revalidatePath("/shop", "layout");
  revalidatePath("/shop/cart");
  revalidatePath("/checkout");
}
