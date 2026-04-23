import type { ReactNode } from "react";
import { auth } from "@clerk/nextjs/server";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { organizationStructuredData } from "@/lib/site";

export default async function MarketingLayout({ children }: { children: ReactNode }) {
  const { userId } = await auth();
  const signedIn = !!userId;

  return (
    <div className="min-h-screen flex flex-col bg-[--jamii-cream,oklch(0.96_0.025_85)]">
      <a
        href="#main-content"
        className="sr-only rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
      />
      <MarketingHeader signedIn={signedIn} />
      <main id="main-content" className="flex-1">{children}</main>
      <MarketingFooter />
    </div>
  );
}
