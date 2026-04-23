import Link from "next/link";
import { absoluteUrl, siteConfig } from "@/lib/site";

const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About Jamii" },
      { href: "/training", label: "Training Programs" },
      { href: "/blog", label: "Blog and Stories" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Products and Learning",
    links: [
      { href: "/shop", label: "Shop Paper Products" },
      { href: "/course", label: "Online Courses" },
      { href: "/about#partnerships", label: "Partnerships and CSR" },
      { href: "/training#programs", label: "School and Community Training" },
    ],
  },
];

export function MarketingFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t bg-card">
      <div className="container mx-auto px-4 py-12 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr_0.9fr_1fr]">
          <div>
            <div className="text-xl font-bold tracking-tight">
              Jamii <span className="text-primary">Products</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
              Jamii Products creates quality paper goods, practical training
              programs, and community-rooted opportunities for customers,
              schools, households, and mission-aligned partners in Kenya.
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground transition hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
              Contact and Location
            </h2>
            <address className="mt-4 not-italic text-sm leading-7 text-muted-foreground">
              <div>{siteConfig.location}</div>
              <a href={`mailto:${siteConfig.email}`} className="mt-2 block hover:text-primary">
                {siteConfig.email}
              </a>
              <a href={`tel:${siteConfig.phone}`} className="block hover:text-primary">
                {siteConfig.phone}
              </a>
              <a href={`tel:${siteConfig.alternatePhone}`} className="block hover:text-primary">
                {siteConfig.alternatePhone}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>Copyright {year} {siteConfig.name}. Crafted in Kenya.</p>
          <div className="flex flex-wrap gap-4">
            <a href={absoluteUrl("/")} className="hover:text-primary">
              www.jamiiproducts.co.ke
            </a>
            <Link href="/contact" className="hover:text-primary">
              Contact the team
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
