import Link from "next/link";
import type { ReactNode } from "react";
import { ShopHeader } from "@/components/shop/ShopHeader";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[--jamii-cream,oklch(0.96_0.025_85)]">
      <ShopHeader />
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="font-bold text-lg mb-2">
              Jamii <span className="text-primary">Shop</span>
            </div>
            <p className="text-muted-foreground">
              Handcrafted paper products — envelopes, gift bags, book covers, packaging, and more.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-2">Shop</div>
            <ul className="space-y-1 text-muted-foreground">
              <li><Link href="/shop">All products</Link></li>
              <li><Link href="/shop/cart">Cart</Link></li>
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
              <li><Link href="/course">Online courses</Link></li>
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
