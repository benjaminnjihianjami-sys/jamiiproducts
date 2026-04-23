import Link from "next/link";
import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth";
import { UserButton } from "@clerk/nextjs";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/payment-options", label: "Payment Options" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/invoices", label: "Invoices" },
  { href: "/admin/courses", label: "Courses" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/users", label: "Users" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-screen flex bg-muted/40">
      <aside className="w-60 border-r bg-card flex flex-col">
        <div className="p-5 border-b">
          <Link href="/admin" className="font-bold text-lg tracking-tight">
            Jamii <span className="text-primary">Admin</span>
          </Link>
        </div>
        <nav className="p-3 flex flex-col gap-1 text-sm flex-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="px-3 py-2 rounded-md hover:bg-muted text-foreground/80 hover:text-foreground transition"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t flex items-center gap-2">
          <UserButton />
          <Link href="/" className="text-xs text-muted-foreground hover:underline">
            ← Back to site
          </Link>
        </div>
      </aside>
      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  );
}
