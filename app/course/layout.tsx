import Link from "next/link";
import type { ReactNode } from "react";
import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";

export default async function CourseLayout({ children }: { children: ReactNode }) {
  const { userId } = await auth();

  return (
    <div className="min-h-screen flex flex-col bg-[--jamii-cream,oklch(0.96_0.025_85)]">
      <header className="border-b bg-card">
        <div className="border-b border-border/60 bg-[--jamii-cream,oklch(0.96_0.025_85)]/90">
          <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-muted-foreground">
            <span>Crafted in Kenya | Packaging, paper goods, and custom workshop orders</span>
            <nav className="flex items-center gap-4">
              <Link href="/">Main site</Link>
              <Link href="/shop">Shop</Link>
            </nav>
          </div>
        </div>

        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/course" className="font-bold text-xl">
            Jamii <span className="text-primary">Courses</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/course" className="hover:text-primary">Catalog</Link>
            <Link href="/course/my-courses" className="hover:text-primary">My courses</Link>
            <Link href="/shop" className="text-muted-foreground hover:text-primary">Shop</Link>
            {userId ? (
              <UserButton />
            ) : (
              <Link
                href="/login"
                className="h-9 px-4 rounded-md bg-primary text-primary-foreground font-medium inline-flex items-center hover:opacity-90"
              >
                Sign in
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-4 py-10 grid grid-cols-1 gap-8 text-sm md:grid-cols-4">
          <div>
            <div className="font-bold text-lg mb-2">
              Jamii <span className="text-primary">Courses</span>
            </div>
            <p className="text-muted-foreground">
              Practical online lessons in paper products, packaging, workshop skills, and small-business growth.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-2">Courses</div>
            <ul className="space-y-1 text-muted-foreground">
              <li><Link href="/course">Catalog</Link></li>
              <li><Link href="/course/my-courses">My courses</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Company</div>
            <ul className="space-y-1 text-muted-foreground">
              <li><Link href="/">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Also from Jamii</div>
            <ul className="space-y-1 text-muted-foreground">
              <li><Link href="/shop">Jamii Shop</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t">
          <div className="container mx-auto px-4 py-4 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Jamii Products. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
