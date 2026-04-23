"use server";

import { revalidatePath } from "next/cache";
import { updateQty } from "@/lib/cart";

export async function updateCartQty(productId: string, formData: FormData) {
  const qty = Math.max(0, Number(formData.get("qty") ?? 0));
  await updateQty(productId, qty);
  revalidatePath("/shop/cart");
}

export async function removeFromCart(productId: string) {
  await updateQty(productId, 0);
  revalidatePath("/shop/cart");
}
