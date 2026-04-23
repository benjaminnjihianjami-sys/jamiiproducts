"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { randomUUID } from "node:crypto";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/slug";
import { putObject, deleteObject } from "@/lib/r2";

async function uploadImages(files: File[]): Promise<string[]> {
  const keys: string[] = [];
  for (const f of files) {
    if (!f || f.size === 0) continue;
    const ext = f.name.split(".").pop() ?? "jpg";
    const key = `products/${randomUUID()}.${ext}`;
    const bytes = Buffer.from(await f.arrayBuffer());
    await putObject(key, bytes, f.type || "image/jpeg");
    keys.push(key);
  }
  return keys;
}

export async function createProduct(formData: FormData) {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "").trim();
  const priceKES = Number(formData.get("priceKES") ?? 0);
  const stock = Number(formData.get("stock") ?? 0);
  const brand = String(formData.get("brand") ?? "").trim() || null;
  const isActive = formData.get("isActive") === "on";
  const files = formData.getAll("images").filter((f): f is File => f instanceof File);

  if (!name) throw new Error("Name required");
  if (!categoryId) throw new Error("Category required");
  if (!Number.isFinite(priceKES) || priceKES < 0) throw new Error("Invalid price");

  const slug = slugInput ? slugify(slugInput) : slugify(name);
  const images = await uploadImages(files);

  await db.product.create({
    data: {
      name,
      slug,
      description,
      categoryId,
      priceKES: Math.round(priceKES),
      stock: Math.round(stock),
      brand,
      images,
      isActive,
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  redirect("/admin/products");
}

export async function updateProduct(id: string, formData: FormData) {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "").trim();
  const priceKES = Number(formData.get("priceKES") ?? 0);
  const stock = Number(formData.get("stock") ?? 0);
  const brand = String(formData.get("brand") ?? "").trim() || null;
  const isActive = formData.get("isActive") === "on";
  const keepImages = formData.getAll("keepImages").map(String);
  const newFiles = formData.getAll("images").filter((f): f is File => f instanceof File);

  const existing = await db.product.findUnique({ where: { id } });
  if (!existing) throw new Error("Product not found");

  const slug = slugInput ? slugify(slugInput) : slugify(name);

  // Figure out which existing images got removed
  const removedKeys = existing.images.filter((k) => !keepImages.includes(k));

  const newKeys = await uploadImages(newFiles);
  const images = [...keepImages, ...newKeys];

  await db.product.update({
    where: { id },
    data: {
      name,
      slug,
      description,
      categoryId,
      priceKES: Math.round(priceKES),
      stock: Math.round(stock),
      brand,
      images,
      isActive,
    },
  });

  // Best-effort cleanup of orphaned R2 keys
  for (const k of removedKeys) await deleteObject(k).catch(() => {});

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  const existing = await db.product.findUnique({ where: { id } });
  if (!existing) return;

  await db.product.delete({ where: { id } });
  for (const k of existing.images) await deleteObject(k).catch(() => {});

  revalidatePath("/admin/products");
  revalidatePath("/shop");
}
