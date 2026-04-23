import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Handshake,
  Mail,
  MapPin,
  Package,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/marketing/ContactForm";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Jamii Products for training programs, bulk packaging, partnerships, and general inquiries.",
  path: "/contact",
  keywords: [
    "contact Jamii Products",
    "bulk packaging inquiries Kenya",
    "training inquiries Nairobi",
    "Jamii partnerships contact",
  ],
  image: "/about/Public%20and%20community%20collaboration.jpg",
});

const CONTACT_CHANNELS = [
  {
    title: "Email us",
    body:
      "For general support, training questions, partnership introductions, and follow-up requests.",
    value: "info@jamiiproducts.co.ke",
    href: "mailto:info@jamiiproducts.co.ke",
    icon: Mail,
  },
  {
    title: "Call the team",
    body:
      "M.D. Damaris Wambui: 0748365636 or +254 728 884 303. Regional Director: C. Kimani.",
    value: "Tap to call the main line",
    href: "tel:+254748365636",
    icon: Phone,
  },
  {
    title: "Visit us",
    body: "Thika Road opposite Mangu, Nairobi, Kenya.",
    value: "Open in maps",
    href: "https://www.google.com/maps/search/?api=1&query=Thika+Road+opposite+Mangu+Nairobi+Kenya",
    icon: MapPin,
  },
];

const CONTACT_REASONS = [
  {
    title: "Training programs",
    body:
      "Reach out for school programs, caregiver-focused training, CSR collaborations, and practical skills pathways.",
    href: "/training",
    icon: GraduationCap,
  },
  {
    title: "Bulk orders and packaging",
    body:
      "Talk to Jamii about envelopes, gift bags, cake boxes, custom packaging, and larger repeat orders.",
    href: "/shop",
    icon: Package,
  },
  {
    title: "Partnerships and community work",
    body:
      "Use the contact page to start conversations around enterprise support, outreach, and mission-aligned collaboration.",
    href: "/about#partnerships",
    icon: Handshake,
  },
];

const CONTACT_NOTES = [
  "Use the message form for detailed inquiries that need context.",
  "Use email if you want to share files, briefs, or longer partnership notes.",
  "Use the main phone line for quick questions, urgent follow-up, or direction to the right person.",
];

export default function ContactPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[--jamii-cream,oklch(0.96_0.025_85)] via-card to-[--jamii-tan,oklch(0.85_0.05_75)]/35">
        <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
          <div>
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Contact Jamii
            </span>
            <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              A cleaner way to reach Jamii for products, training, and partnerships.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              Whether you are asking about training programs, bulk packaging, product
              orders, or collaboration opportunities, this page helps you choose the
              fastest and clearest way to connect with the team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:info@jamiiproducts.co.ke"
                className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90 sm:w-auto"
              >
                Email Jamii
              </a>
              <a
                href="tel:+254748365636"
                className="inline-flex h-11 w-full items-center justify-center rounded-md border px-6 font-semibold hover:bg-muted sm:w-auto"
              >
                Call the team
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            {CONTACT_CHANNELS.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("https://") ? "_blank" : undefined}
                  rel={item.href.startsWith("https://") ? "noreferrer" : undefined}
                  className="group rounded-[2rem] border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-xl font-bold">{item.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
                      <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                        <span>{item.value}</span>
                        <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <ContactForm />

          <div className="space-y-6">
            <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Best route for each need
              </p>
              <div className="mt-6 grid gap-4">
                {CONTACT_REASONS.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="group rounded-[1.75rem] border bg-[--jamii-cream,oklch(0.96_0.025_85)] p-5 transition hover:border-primary/35 hover:bg-secondary/60"
                    >
                      <div className="flex items-start gap-4">
                        <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-card text-primary shadow-sm">
                          <Icon className="size-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold">{item.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {item.body}
                          </p>
                          <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                            <span>Go to section</span>
                            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Before you send
              </p>
              <div className="mt-5 grid gap-3">
                {CONTACT_NOTES.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-4 py-4 text-sm leading-6 text-muted-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Location
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight">
                Thika Road opposite Mangu, Nairobi, Kenya.
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                If you are planning a visit, calling ahead helps Jamii direct you to
                the right person for product discussions, training conversations, or
                partnership meetings.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Thika+Road+opposite+Mangu+Nairobi+Kenya"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90 sm:w-auto"
                >
                  Open location
                </a>
                <a
                  href="mailto:info@jamiiproducts.co.ke"
                  className="inline-flex h-11 w-full items-center justify-center rounded-md border px-6 font-semibold hover:bg-muted sm:w-auto"
                >
                  Share a brief by email
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
