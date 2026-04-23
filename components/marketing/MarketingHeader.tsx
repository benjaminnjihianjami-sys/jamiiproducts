"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { cn } from "@/lib/utils";

const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/training", label: "Training" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const ACTION_LINKS = [
  { href: "/shop", label: "Shop", tone: "primary" as const },
  { href: "/course", label: "Courses", tone: "secondary" as const },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MarketingHeader({ signedIn }: { signedIn: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex min-h-18 items-center justify-between gap-4 py-3">
          <Link href="/" className="text-xl font-bold tracking-tight">
            Jamii <span className="text-primary">Products</span>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary">
            {PRIMARY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition hover:bg-muted hover:text-primary",
                  isActive(pathname, link.href)
                    ? "bg-secondary text-primary"
                    : "text-foreground/75",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {ACTION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "inline-flex h-10 items-center rounded-full px-5 text-sm font-semibold transition",
                  link.tone === "primary"
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "border border-border bg-background text-accent hover:bg-muted",
                )}
              >
                {link.label}
              </Link>
            ))}

            {signedIn ? (
              <UserButton />
            ) : (
              <Link
                href="/login"
                className="inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium hover:bg-muted"
              >
                Sign in
              </Link>
            )}
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-full border bg-background text-foreground lg:hidden"
            onClick={() => setMobileOpen((current) => !current)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {mobileOpen ? (
          <div
            id="mobile-nav"
            className="grid gap-4 border-t py-4 lg:hidden"
          >
            <nav className="grid gap-2" aria-label="Mobile primary">
              {PRIMARY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm font-medium transition",
                    isActive(pathname, link.href)
                      ? "bg-secondary text-primary"
                      : "bg-background text-foreground/80 hover:bg-muted",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="grid gap-2">
              {ACTION_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "inline-flex h-11 items-center justify-center rounded-2xl px-5 text-sm font-semibold transition",
                    link.tone === "primary"
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border border-border bg-background text-accent hover:bg-muted",
                  )}
                >
                  {link.tone === "primary" ? <ShoppingBag className="mr-2 size-4" /> : null}
                  {link.label}
                </Link>
              ))}

              {signedIn ? (
                <div className="flex items-center justify-between rounded-2xl border bg-background px-4 py-3">
                  <span className="text-sm font-medium text-foreground/80">Account</span>
                  <UserButton />
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-2xl border bg-background px-5 text-sm font-medium hover:bg-muted"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
