"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addToCart } from "@/lib/cart";

export async function addProductToCartAction(productId: string, formData: FormData) {
  const qty = Math.max(1, Number(formData.get("qty") ?? 1));
  await addToCart(productId, qty);
  revalidatePath("/shop");
  revalidatePath("/shop/cart");
  redirect("/shop/cart");
}
