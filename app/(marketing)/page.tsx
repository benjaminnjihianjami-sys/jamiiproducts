import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  GraduationCap,
  Handshake,
  Leaf,
  Package,
} from "lucide-react";
import { HeroCarousel, type CarouselSlide } from "@/components/marketing/HeroCarousel";
import {
  LogoCarousel,
  type LogoCarouselItem,
} from "@/components/marketing/LogoCarousel";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Jamii Products",
  description:
    "Discover Jamii Products: quality paper goods, practical training, community partnerships, and stories of impact in Kenya.",
  path: "/",
  keywords: [
    "Jamii Products",
    "paper products Kenya",
    "custom packaging Nairobi",
    "paper craft training Kenya",
    "community empowerment Kenya",
  ],
  image: "/about/Built%20on%20people%20and%20process.jpg",
});

function assetPath(...segments: string[]) {
  return `/${segments.map((segment) => encodeURIComponent(segment)).join("/")}`;
}

const LANDING_HIGHLIGHTS = [
  {
    icon: Package,
    eyebrow: "Made Well",
    title: "Products shaped for real everyday use",
    body:
      "From packaging to gift-ready paper goods, Jamii focuses on products that feel useful, reliable, and well finished.",
  },
  {
    icon: GraduationCap,
    eyebrow: "Skills First",
    title: "Training built from practical production",
    body:
      "What Jamii teaches comes directly from hands-on workshop experience, making learning feel grounded and market-relevant.",
  },
  {
    icon: Handshake,
    eyebrow: "Community Rooted",
    title: "Growth connected to people and partnerships",
    body:
      "The brand stands out because it brings together craftsmanship, community collaboration, and visible local impact.",
  },
];

const HERO_SLIDES: CarouselSlide[] = [
  {
    eyebrow: "Shop",
    title: "Paper goods made for gifting, packaging, and trusted everyday business use.",
    description:
      "Jamii creates practical paper products that balance strength, presentation, and consistent everyday value for homes, businesses, and events.",
    image: assetPath("hero slider", "class.jpg"),
    href: "/shop",
    cta: "Explore the shop",
    accent: "var(--jamii-brick, oklch(0.48 0.14 32))",
    stats: ["From the workshop", "Gift bags, envelopes, cake boxes"],
  },
  {
    eyebrow: "Courses",
    title: "Learn the craft through guided, practical lessons shaped by real production work.",
    description:
      "Jamii is both a maker and a teacher, offering training and learning pathways that connect craftsmanship to confidence, enterprise, and opportunity.",
    image: assetPath("hero slider", "CSR2.jpg"),
    href: "/course",
    cta: "Browse courses",
    accent: "var(--jamii-olive, oklch(0.5 0.08 125))",
    stats: ["Skill building", "Hands-on lessons and guided growth"],
  },
  {
    eyebrow: "Community",
    title: "Training and partnerships that turn craftsmanship into opportunity.",
    description:
      "Schools, caregivers, community groups, and mission-aligned partners are part of the wider Jamii story of empowerment through practical skill building.",
    image: assetPath("hero slider", "CSR6.jpg"),
    href: "/training",
    cta: "See training programs",
    accent: "var(--jamii-tan, oklch(0.85 0.05 75))",
    stats: ["Beyond products", "Training, sustainability, and impact"],
  },
];

const ACHIEVEMENTS = [
  {
    icon: Package,
    eyebrow: "Products",
    title: "Useful paper goods with real everyday value",
    body:
      "Jamii serves homes, businesses, events, and institutions with products designed for presentation, durability, and consistent function.",
  },
  {
    icon: GraduationCap,
    eyebrow: "Training",
    title: "Skills programs shaped by practical production work",
    body:
      "Our training approach brings manufacturing knowledge into schools, communities, and inclusive learning spaces where skills can grow into opportunity.",
  },
  {
    icon: Handshake,
    eyebrow: "Partnerships",
    title: "Community work strengthened through collaboration",
    body:
      "Jamii builds trust through partnerships that help training, empowerment, and enterprise support reach the people who need them most.",
  },
  {
    icon: Leaf,
    eyebrow: "Sustainability",
    title: "Responsible making rooted in reuse and relevance",
    body:
      "Recycling, practical design, and useful outcomes are part of how Jamii connects production quality to long-term community value.",
  },
];

const MEDIA_LOGOS: LogoCarouselItem[] = [
  { src: assetPath("logos", "3be7d9dc3961f0e626a9ee549daa2104.jpg"), alt: "Media partner logo" },
  { src: assetPath("logos", "Citizen_Television_2010_logo.webp"), alt: "Citizen Television logo" },
  { src: assetPath("logos", "images (1).jpeg"), alt: "Media logo one" },
  { src: assetPath("logos", "images (2).jpeg"), alt: "Media logo two" },
  { src: assetPath("logos", "images (3).jpeg"), alt: "Media logo three" },
  { src: assetPath("logos", "images.jpeg"), alt: "Media logo four" },
  { src: assetPath("logos", "Kameme_TV_Logo.webp"), alt: "Kameme TV logo" },
  { src: assetPath("logos", "KTN.2014-present_logo.jpg"), alt: "KTN logo" },
];

const RECOGNITION_STORIES = [
  {
    title: "Recognized for local impact",
    body:
      "Public and community attention continues to affirm the value of Jamii's work across products, training, and local empowerment efforts.",
    image: assetPath("about", "Recognized for local impact.jpg"),
  },
  {
    title: "Training moments that build confidence",
    body:
      "Jamii's hands-on model is designed to help learners see progress, gain practical experience, and connect skills to real possibility.",
    image: assetPath("random", "class.jpg"),
  },
  {
    title: "CSR work grounded in practical support",
    body:
      "From community engagement to institutional collaboration, Jamii's wider mission is visible in the spaces where training meets real-life need.",
    image: assetPath("random", "CSR5.jpg"),
  },
];

const ACTIONS = [
  {
    href: "/shop",
    title: "Shop products",
    body: "Explore envelopes, gift bags, cake boxes, packaging, and more.",
  },
  {
    href: "/training",
    title: "Explore training",
    body: "See how Jamii training supports schools, caregivers, and communities.",
  },
  {
    href: "/about#partnerships",
    title: "Partner with Jamii",
    body: "Learn more about CSR, partnerships, and community-led collaboration.",
  },
];

export default function MarketingHome() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[--jamii-cream,oklch(0.96_0.025_85)] via-card to-[--jamii-tan,oklch(0.85_0.05_75)]/40">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.25em] text-accent">
              Crafted in Kenya
            </span>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Paper products,
              <br />
              practical training,
              <br />
              and <span className="text-primary">community impact</span>.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Jamii Products makes quality paper goods, trains practical skills, and
              works alongside partners and communities to turn craftsmanship into
              dignity, opportunity, and everyday value.
            </p>
            <div className="mt-6 rounded-[1.75rem] border bg-card/80 p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 size-5 text-primary" />
                <p className="text-sm leading-6 text-muted-foreground">
                  Built for trust through product quality, practical learning,
                  sustainability, and visible recognition across community and media spaces.
                </p>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90 sm:w-auto"
              >
                Visit the shop
                <ArrowRight className="ml-2 size-4" />
              </Link>
              <Link
                href="/course"
                className="inline-flex h-11 w-full items-center justify-center rounded-md border px-6 hover:bg-muted sm:w-auto"
              >
                Explore courses
              </Link>
              <Link
                href="/about"
                className="inline-flex h-11 w-full items-center justify-center rounded-md border px-6 hover:bg-muted sm:w-auto"
              >
                Learn our story
              </Link>
            </div>
          </div>
          <HeroCarousel slides={HERO_SLIDES} />
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Why Jamii Stands Out
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              A brand story built on craft, learning, and visible local relevance.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              The homepage works best when it gives a strong first impression, not a second menu.
              This section now explains what makes Jamii feel distinct before visitors choose where
              to go next.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {LANDING_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-[1.75rem] border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-[--jamii-cream,oklch(0.96_0.025_85)] text-primary shadow-sm">
                      <Icon className="size-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                      {item.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold leading-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[--jamii-cream,oklch(0.96_0.025_85)] via-card to-[--jamii-tan,oklch(0.85_0.05_75)]/30">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
              <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
                Why People Trust Jamii
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
                A stronger first impression built on proof, purpose, and visible work.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                Jamii stands out best when visitors can quickly see the full picture:
                quality products, hands-on training, meaningful partnerships, and a
                brand that keeps showing up where practical impact matters.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {ACHIEVEMENTS.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className="rounded-[1.75rem] border bg-[--jamii-cream,oklch(0.96_0.025_85)] p-5 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-card text-primary shadow-sm">
                          <Icon className="size-5" />
                        </div>
                        <div className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                          {item.eyebrow}
                        </div>
                      </div>
                      <h3 className="mt-4 text-xl font-bold leading-tight">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {item.body}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6">
              <div className="overflow-hidden rounded-[2rem] border bg-card shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath("about", "Built on people and process.jpg")}
                  alt="Jamii team and production process"
                  className="h-[320px] w-full object-cover"
                />
                <div className="border-t p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                    Achievements that feel real
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    The most convincing Jamii story is not a slogan. It is the visible
                    connection between products, people, process, and progress.
                  </p>
                </div>
              </div>

              <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  Ready to take the next step?
                </p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight">
                  Shop the products, discover training, or explore Jamii&apos;s wider mission.
                </h3>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/shop"
                    className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90 sm:w-auto"
                  >
                    Shop now
                  </Link>
                  <Link
                    href="/training"
                    className="inline-flex h-11 w-full items-center justify-center rounded-md border px-6 font-semibold hover:bg-muted sm:w-auto"
                  >
                    View training
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
            Media and Social Proof
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
            Recognition, partnerships, and community credibility woven into the page.
          </h2>
        </div>

        <div className="mt-10">
          <LogoCarousel items={MEDIA_LOGOS} />
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {RECOGNITION_STORIES.map((story) => (
            <article
              key={story.title}
              className="overflow-hidden rounded-[2rem] border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={story.image}
                  alt={story.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{story.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {story.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y bg-card">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold">Shaping possibilities with every sheet.</h2>
            <p className="mt-4 text-muted-foreground">
              We do not just make paper products. We turn paper into tools, gifts,
              packaging, training pathways, and stories of growth. From bulk envelopes
              for your office to community-centered skill building, everything is shaped
              with care, purpose, and practical relevance.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex font-semibold text-primary hover:underline"
            >
              More about Jamii
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 text-sm">
            {[
              ["Products", "Packaging, envelopes, bags, and practical paper goods"],
              ["Training", "Programs shaped for schools and community learning"],
              ["M-Pesa", "Accessible local payment for customers in Kenya"],
              ["Kenya", "Crafted with local context, purpose, and pride"],
            ].map(([key, value]) => (
              <li key={key} className="rounded-xl bg-muted/40 p-5">
                <div className="text-2xl font-bold text-primary">{key}</div>
                <div className="mt-1 text-muted-foreground">{value}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="rounded-[2rem] bg-gradient-to-br from-[--jamii-brick,oklch(0.48_0.14_32)] via-[oklch(0.44_0.11_36)] to-[--jamii-olive,oklch(0.5_0.08_125)] p-8 text-primary-foreground shadow-[0_20px_70px_rgba(80,47,24,0.24)] md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em]">
                Strong Next Step
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
                Choose the Jamii path that fits what you need right now.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-primary-foreground/85">
                Whether you are buying products, exploring training, or looking for a
                partner with practical community roots, this page should make the next action feel clear.
              </p>
            </div>

            <div className="grid gap-4">
              {ACTIONS.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="group rounded-[1.5rem] border border-white/20 bg-white/10 p-5 transition hover:bg-white/16"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-lg font-semibold">{action.title}</div>
                      <p className="mt-2 text-sm leading-6 text-primary-foreground/80">
                        {action.body}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 size-5 transition group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
