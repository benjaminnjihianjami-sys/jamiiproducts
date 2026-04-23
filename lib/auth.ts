import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "./db";
import type { User } from "@prisma/client";

/**
 * Get the current authenticated user, syncing from Clerk to the local DB
 * on first hit if the webhook hasn't landed yet. Returns null when signed out.
 */
export async function getCurrentUser(): Promise<User | null> {
  const { userId } = await auth();
  if (!userId) return null;

  const existing = await db.user.findUnique({ where: { id: userId } });
  if (existing) return existing;

  const cu = await currentUser();
  if (!cu) return null;
  const email = cu.primaryEmailAddress?.emailAddress ?? cu.emailAddresses[0]?.emailAddress;
  if (!email) return null;

  return db.user.upsert({
    where: { id: userId },
    update: {},
    create: {
      id: userId,
      email,
      name: [cu.firstName, cu.lastName].filter(Boolean).join(" ") || null,
      role: (cu.publicMetadata?.role === "admin" ? "ADMIN" : "USER") as "USER" | "ADMIN",
    },
  });
}

export async function requireUser(): Promise<User> {
  const u = await getCurrentUser();
  if (!u) redirect("/login");
  return u;
}

export async function requireAdmin(): Promise<User> {
  const u = await requireUser();
  if (u.role !== "ADMIN") redirect("/");
  return u;
}
