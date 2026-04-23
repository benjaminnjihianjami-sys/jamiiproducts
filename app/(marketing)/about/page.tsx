import type { Metadata } from "next";
import Link from "next/link";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about Jamii Products, our paper craft story, partnerships, and the values that shape our work.",
  path: "/about",
  keywords: [
    "about Jamii Products",
    "paper products company Kenya",
    "CSR partnerships Kenya",
    "community empowerment through craft",
  ],
  image: "/about/CEO%201.jpg",
});

const WHY_CHOOSE_US = [
  {
    title: "Quality that holds up",
    body:
      "From envelopes and gift bags to custom packaging, every product is made with care, consistency, and practical everyday use in mind.",
  },
  {
    title: "Craft informed by experience",
    body:
      "We combine hands-on production knowledge with continuous learning so our work stays dependable, useful, and relevant.",
  },
  {
    title: "Rooted in sustainability",
    body:
      "Jamii Products is committed to thoughtful material choices, efficient production, and solutions that support a greener future.",
  },
  {
    title: "Trusted by people and businesses",
    body:
      "Customers choose us for products they can rely on, responsive service, and a brand that keeps improving with every order.",
  },
];

const PARTNERSHIPS = [
  {
    title: "Jamii Industrial Park Ltd",
    body:
      "Our manufacturing work provides the practical base for product innovation, training, and enterprise support built around paper craft.",
    image: "Jamii Industrial Park Ltd.jpg",
  },
  {
    title: "Jamii Hope and Empowerment CBO",
    body:
      "Our community partner helps extend skills programs into schools, households, and grassroots spaces where training can translate into real opportunity.",
    image: "Jamii Hope and Empowerment CBO.jpg",
  },
  {
    title: "Public and community collaboration",
    body:
      "Jamii works with institutions, local leaders, and mission-aligned partners to make programs more accessible, credible, and useful to the people they serve.",
    image: "Public and community collaboration.jpg",
  },
];

const CSR_FOCUS = [
  "Support caregivers, special-needs households, and underserved communities with practical income skills.",
  "Create structured training pathways for youth who need hands-on, market-relevant production experience.",
  "Strengthen schools and community groups through accessible craft-based empowerment initiatives.",
];

const VISION_PILLARS = [
  "Grow craftsmanship into dependable livelihoods",
  "Expand sustainable paper manufacturing and recycling practices",
  "Strengthen community-based enterprise through practical support",
];

const FEATURED_STORIES = [
  {
    title: "Recognized for local impact",
    body:
      "Community and media attention continue to spotlight the practical value of our products and the story behind their craft.",
    image: "Recognized for local impact.jpg",
  },
  {
    title: "A brand growing with purpose",
    body:
      "As Jamii grows, we remain focused on useful products, better processes, and creating opportunities through skilled workmanship.",
    image: "A brand growing with purpose.jpg",
  },
  {
    title: "Built on people and process",
    body:
      "Behind every finished product is a process shaped by care, teamwork, and a commitment to doing the work well.",
    image: "Built on people and process.jpg",
  },
];

const MEDIA_COVERAGE = [
  {
    title: "Jeff Koinange feature",
    body:
      "High-visibility interviews reinforce credibility and make the Jamii story easier to trust at a glance.",
    image: "JAMII PRODUCTS - JEFF KOINANGE.jpg",
  },
  {
    title: "Muoroto FM mention",
    body:
      "Audio and vernacular channels help the message travel through everyday local networks, not just digital spaces.",
    image: "MUOROTO FM.jpg",
  },
  {
    title: "Jamba TV spotlight",
    body:
      "Media visibility keeps reinforcing Jamii as a working brand with momentum, consistency, and wider public recognition.",
    image: "JAMBA TV.jpg",
  },
];

function aboutImage(file: string) {
  return `/about/${encodeURIComponent(file)}`;
}

function mediaImage(file: string) {
  return `/media/${encodeURIComponent(file)}`;
}

export default function AboutPage() {
  const featuredMediaStory = MEDIA_COVERAGE[0];
  const supportingMediaStories = MEDIA_COVERAGE.slice(1, 3);
  const additionalMediaStories = MEDIA_COVERAGE.slice(3);

  return (
    <div>
      <section className="bg-gradient-to-br from-[--jamii-cream,oklch(0.96_0.025_85)] via-card to-[--jamii-tan,oklch(0.85_0.05_75)]/35">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-[1.1fr_1fr] md:items-center md:py-24">
          <div className="space-y-5">
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              About Us
            </span>
            <div className="rounded-3xl border bg-card p-6 shadow-sm md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Crafting the future with every sheet
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                Jamii Products turns paper into useful products, thoughtful packaging,
                and everyday possibilities.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
                We are a Kenyan brand dedicated to producing quality paper goods that
                balance function, creativity, and care. By combining practical
                craftsmanship with innovation, we serve homes, businesses, and
                communities with products designed for strength, sustainability, and
                lasting value.
              </p>
            </div>

            <div className="rounded-3xl border bg-card p-6 shadow-sm md:p-8">
              <h2 className="text-2xl font-bold">Why Choose Us?</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {WHY_CHOOSE_US.map((item) => (
                  <article key={item.title} className="rounded-2xl bg-muted/55 p-4">
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {item.body}
                    </p>
                  </article>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90 sm:w-auto"
                >
                  View products
                </Link>
                <p className="text-sm text-muted-foreground">
                  Built for customers who value quality, trust, and steady improvement.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
              <div className="overflow-hidden rounded-[2rem] border bg-card shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={aboutImage("CEO 1.jpg")}
                  alt="Jamii Products leadership portrait"
                  className="h-full min-h-[340px] w-full object-cover"
                />
              </div>
              <div className="grid gap-4 sm:pt-10">
                <div className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={aboutImage("CEO 3.jpg")}
                    alt="Jamii Products leadership portrait detail"
                    className="h-32 w-full object-cover md:h-40"
                  />
                </div>
                <div className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={aboutImage("CEO 2.jpg")}
                    alt="Jamii Products executive portrait"
                    className="h-52 w-full object-cover md:h-64"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border bg-card px-4 py-3 shadow-sm md:absolute md:-bottom-5 md:left-8 md:mt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                Crafted in Kenya
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Paper goods shaped by care, skill, and community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="partnerships" className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Partnerships and CSR
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              Collaboration is part of how Jamii creates impact.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              Jamii&apos;s work goes beyond production. Through strategic partnerships
              and CSR-led initiatives, we support practical training, community
              access, and entrepreneurship pathways that connect craft with dignity,
              income, and local opportunity.
            </p>

            <div className="mt-8 grid gap-4">
              {PARTNERSHIPS.map((item) => (
                <article key={item.title} className="overflow-hidden rounded-2xl bg-muted/55 shadow-sm">
                  <div className="grid gap-0 md:grid-cols-[0.42fr_0.58fr] md:items-stretch">
                    <div className="overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={aboutImage(item.image)}
                        alt={item.title}
                        className="h-48 w-full object-cover md:h-full"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                CSR priorities
              </p>
              <div className="mt-5 grid gap-3">
                {CSR_FOCUS.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 py-4 text-sm leading-6 text-muted-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                This work is designed to widen access to skills, support household
                resilience, and encourage community-based enterprise growth.
              </p>
            </div>

            <div
              id="vision"
              className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Our vision
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight">
                A future where craft, training, and enterprise move communities forward.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
                Jamii aims to grow a trusted ecosystem where practical skills open the
                door to sustainable livelihoods, responsible production, and local
                businesses that can serve families and institutions with confidence.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {VISION_PILLARS.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border bg-[--jamii-cream,oklch(0.96_0.025_85)] p-4 text-sm leading-6 text-muted-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
            Endorsements
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
            Voices that reflect the Jamii Products mission
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Media mentions and community attention have helped shine a light on our
            work, our values, and the role thoughtful craftsmanship can play in
            everyday life.
          </p>
        </div>

        <div className="mt-10 rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
          <div className="grid gap-5 md:grid-cols-3">
              {FEATURED_STORIES.map((story) => (
                <article
                  key={story.title}
                  className="overflow-hidden rounded-[1.5rem] border bg-[--jamii-cream,oklch(0.96_0.025_85)]"
                >
                   {/* eslint-disable-next-line @next/next/no-img-element */}
                   <img
                     src={aboutImage(story.image)}
                     alt={story.title}
                     className="h-48 w-full object-cover"
                   />
                  <div className="p-5">
                    <h3 className="text-lg font-semibold">{story.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {story.body}
                    </p>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[--jamii-cream,oklch(0.96_0.025_85)] via-card to-[--jamii-tan,oklch(0.85_0.05_75)]/25">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Seen in the Media
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              Public coverage that gives the Jamii story stronger reach and recognition.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Instead of placeholder link lists, this section shows real coverage moments so visitors
              can immediately feel the visibility, credibility, and momentum around the brand.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="group overflow-hidden rounded-[2rem] border bg-card shadow-sm">
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaImage(featuredMediaStory.image)}
                  alt={featuredMediaStory.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(24,16,10,0.74)] via-[rgba(24,16,10,0.2)] to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-white/80">
                    Featured media moment
                  </p>
                  <h3 className="mt-3 text-2xl font-bold md:text-3xl">
                    {featuredMediaStory.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85">
                    {featuredMediaStory.body}
                  </p>
                </div>
              </div>
            </article>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {supportingMediaStories.map((item) => (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={mediaImage(item.image)}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {additionalMediaStories.length > 0 ? (
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {additionalMediaStories.map((item) => (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={mediaImage(item.image)}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
