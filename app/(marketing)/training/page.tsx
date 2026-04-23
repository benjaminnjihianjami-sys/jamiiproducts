import type { Metadata } from "next";
import Link from "next/link";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Training",
  description:
    "Explore Jamii Products training programs in schools, CSR initiatives, and community empowerment through practical paper craft skills.",
  path: "/training",
  keywords: [
    "Jamii training programs",
    "paper craft training Kenya",
    "CSR training Kenya",
    "school training programs Kenya",
  ],
  image: "/training%20pics/TRAINING%20WITH%20PURPOSE.jpg",
});

const PROGRAMS = [
  {
    title: "Special Unit Training in Schools",
    body:
      "Structured training for learners and school communities that introduces khaki paper manufacturing, product finishing, and confidence-building practical work.",
    image: "SPECIAL UNIT TRAINING PROGRAM.jpg",
  },
  {
    title: "CSR Programme",
    body:
      "Partnership-ready training designed for organizations that want to support sustainability, skills transfer, and livelihood creation through measurable community impact.",
    image: "CSR.jpg",
  },
  {
    title: "PWDs and Caregiver Training",
    body:
      "Inclusive, hands-on sessions that equip caregivers and persons with disabilities with practical production, branding, and income-generation skills.",
    image: "PWDs and Caregiver Training.jpg",
  },
];

const SPONSORSHIP_HIGHLIGHTS = [
  "A sponsored milestone program inspired by support from Switzerland-based partners.",
  "Reduced-fee access designed to widen participation and lower barriers to entry.",
  "Limited-slot positioning that frames the program as timely, practical, and high-demand.",
];

const SKILLS = [
  "Packaging bags",
  "Branding",
  "Envelopes",
  "Marketing",
  "Book covers",
  "Cutting rolls",
  "Cake boxes",
  "Gift bags",
  "Popcorn bags",
  "Recycling waste into briquettes and dustbins",
];

const MODEL = [
  {
    step: "01",
    title: "Manufacturing",
    body:
      "Learners begin with the practical foundations of khaki paper production, quality control, and product finishing.",
  },
  {
    step: "02",
    title: "Training",
    body:
      "Jamii translates production knowledge into guided lessons that build technical confidence and entrepreneurial readiness.",
  },
  {
    step: "03",
    title: "Enterprise Support",
    body:
      "Graduates are encouraged toward small-business thinking through branding, market awareness, and locally relevant product ideas.",
  },
];

const BENEFICIARIES = [
  {
    title: "Caregivers and special-needs households",
    body:
      "Programs are shaped to support families looking for practical, dignified income pathways rooted in usable craft skills.",
    image: "Caregivers and special-needs households.jpg",
  },
  {
    title: "Young men and women under 35",
    body:
      "Training creates a hands-on starting point for youth interested in production, customization, and micro-enterprise opportunities.",
    image: "Young men and women under 35.jpg",
  },
  {
    title: "Mothers, fathers, and community groups",
    body:
      "Jamii's model works well in households and local institutions where shared skills can turn into steady, community-based economic activity.",
    image: "Mothers, fathers, and community groups.jpg",
  },
];

const OUTREACH = [
  {
    title: "Community-first promotion",
    body:
      "Training awareness is designed to move through trusted local networks, schools, and partner-led mobilization.",
  },
  {
    title: "Vernacular and national media",
    body:
      "The outreach strategy highlighted vernacular radio and national media as channels for reaching diverse communities across Kenya.",
  },
  {
    title: "Practical enrollment momentum",
    body:
      "Communication focuses on affordability, urgency, and visible outcomes so interested learners can quickly understand the value of joining.",
  },
];

function trainingImage(file: string) {
  return `/training%20pics/${encodeURIComponent(file)}`;
}

export default function TrainingPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[--jamii-cream,oklch(0.96_0.025_85)] via-card to-[--jamii-tan,oklch(0.85_0.05_75)]/40">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
          <div>
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Training Programs
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Skills-focused training that turns paper craft into opportunity.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              Jamii Products training programs blend practical paper manufacturing,
              entrepreneurship, sustainability, and community empowerment. The goal
              is simple: help learners build usable skills that can grow into
              confidence, income, and long-term impact.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#programs"
                className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90 sm:w-auto"
              >
                Explore programs
              </Link>
              <Link
                href="/course"
                className="inline-flex h-11 w-full items-center justify-center rounded-md border px-6 font-semibold hover:bg-muted sm:w-auto"
              >
                Browse courses
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["3", "Core training tracks"],
                ["Hands-on", "Production-led learning"],
                ["Impact", "Skills linked to livelihoods"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border bg-card px-4 py-4 shadow-sm">
                  <div className="text-2xl font-bold text-primary">{value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
              <div className="overflow-hidden rounded-[2rem] border bg-card shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={trainingImage("TRAINING WITH PURPOSE.jpg")}
                  alt="Jamii training session"
                  className="h-full min-h-[360px] w-full object-cover"
                />
              </div>
              <div className="grid gap-4 sm:pt-12">
                <div className="overflow-hidden rounded-[1.75rem] border bg-card shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={trainingImage("WHY THIS MATTERS.jpg")}
                    alt="Participants with finished paper products"
                    className="h-44 w-full object-cover md:h-52"
                  />
                </div>
                <div className="rounded-[1.75rem] border bg-card p-5 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                    Why this matters
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    The source materials point to one clear story: demand is real,
                    access matters, and practical craft skills can open new doors for
                    learners, caregivers, schools, and communities.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border bg-card px-4 py-3 shadow-sm md:absolute md:-bottom-5 md:left-8 md:mt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                Training with purpose
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Manufacturing, mentorship, and enterprise support in one journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="programs" className="container mx-auto px-4 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
            Program Tracks
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
            Training designed for schools, communities, and inclusive growth.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            These tracks turn the source materials into a clearer public-facing
            structure: who the training serves, what it teaches, and why each path
            matters.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <article key={program.title} className="overflow-hidden rounded-[2rem] border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={trainingImage(program.image)}
                  alt={program.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,28,15,0.72)] via-[rgba(44,28,15,0.22)] to-transparent" />
                <div className="absolute left-5 top-5 inline-flex rounded-full bg-white/88 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary shadow-sm backdrop-blur-sm">
                  Jamii Track
                </div>
              </div>
              <div className="p-6 md:p-7">
                <h3 className="text-2xl font-bold">{program.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {program.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-card border-y">
        <div className="container mx-auto grid gap-8 px-4 py-16 md:grid-cols-[0.95fr_1.05fr] md:items-center">
          <div className="overflow-hidden rounded-[2rem] border bg-[--jamii-cream,oklch(0.96_0.025_85)] shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={trainingImage("A training push shaped by sponsorship, affordability, and urgency..jpg")}
              alt="Sponsored Jamii training milestone"
              className="h-full min-h-[320px] w-full object-cover"
            />
          </div>

          <div className="rounded-[2rem] border bg-[--jamii-cream,oklch(0.96_0.025_85)] p-6 shadow-sm md:p-8">
            <span className="inline-block rounded-full bg-card px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Sponsored milestone
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              A training push shaped by sponsorship, affordability, and urgency.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              The flyer materials point to a milestone announcement built around
              sponsored access. For the public page, that message works best as a
              credibility section: external support helped make training more
              affordable while demand remained high and slots stayed limited.
            </p>
            <div className="mt-6 grid gap-3">
              {SPONSORSHIP_HIGHLIGHTS.map((item) => (
                <div key={item} className="rounded-2xl border bg-card px-4 py-4 text-sm leading-6 text-muted-foreground">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Skills and Outcomes
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              Practical outputs learners can take into work, business, and daily life.
            </h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {SKILLS.map((skill) => (
                <div
                  key={skill}
                  className="rounded-2xl border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 py-4 text-sm font-medium text-foreground shadow-sm"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Three-phase model
            </p>
            <div className="mt-5 grid gap-4">
              {MODEL.map((item) => (
                <article key={item.step} className="rounded-2xl bg-muted/55 p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                    Step {item.step}
                  </div>
                  <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[--jamii-cream,oklch(0.96_0.025_85)] via-card to-[--jamii-tan,oklch(0.85_0.05_75)]/30">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Access and Reach
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              Built for the people and communities the program is trying to reach.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              The materials point to a broad community focus, especially among
              caregivers, youth, and households looking for practical ways to turn
              skills into sustainable livelihoods.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {BENEFICIARIES.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-[2rem] border bg-card shadow-sm">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={trainingImage(item.image)}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
            <div className="grid gap-5 lg:grid-cols-3">
              {OUTREACH.map((item) => (
                <article key={item.title} className="rounded-2xl bg-muted/55 p-5">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="rounded-[2rem] border bg-card p-8 shadow-sm md:p-10">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
                Next Step
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
                Explore the training story now, and grow into the deeper Jamii learning experience.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                This page introduces the purpose and reach of Jamii training. From
                here, visitors can continue into Jamii courses or learn more about
                the partnerships and community mission behind the work.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/course"
                className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90 sm:w-auto"
              >
                Explore courses
              </Link>
              <Link
                href="/about#partnerships"
                className="inline-flex h-11 w-full items-center justify-center rounded-md border px-6 font-semibold hover:bg-muted sm:w-auto"
              >
                View partnerships
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
