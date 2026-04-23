import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  formatBlogDate,
  getAllBlogPosts,
  getFeaturedBlogPosts,
} from "@/lib/blog";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Blog",
  description:
    "Stories, insights, and practical ideas from Jamii Products on paper craft, training, packaging, and community impact.",
  path: "/blog",
  keywords: [
    "Jamii blog",
    "packaging stories Kenya",
    "training stories Kenya",
    "paper craft insights",
  ],
  image: "/random/class.jpg",
});

const BLOG_HERO_IMAGE = "/about/Built%20on%20people%20and%20process.jpg";
const BLOG_HERO_ALT = "Jamii Products workshop and team process";

export default function BlogPage() {
  const posts = getAllBlogPosts();
  const featured = getFeaturedBlogPosts();
  const lead = featured[0] ?? posts[0];
  const topStories = posts.filter((post) => post.slug !== lead.slug).slice(0, 2);
  const latest = posts.filter((post) => post.slug !== lead.slug).slice(2);
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  return (
    <div>
      <section className="bg-gradient-to-br from-[--jamii-cream,oklch(0.96_0.025_85)] via-card to-[--jamii-tan,oklch(0.85_0.05_75)]/35">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Blog and Stories
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Stories from the workshop, the classroom, and the communities we serve.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              The Jamii blog shares practical updates on paper products, training
              programs, partnerships, recycling, and the everyday work behind our
              mission to create useful products and meaningful opportunities.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="overflow-hidden rounded-[2rem] border bg-card shadow-sm">
              <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative min-h-[320px] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={BLOG_HERO_IMAGE}
                    alt={BLOG_HERO_ALT}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(37,24,14,0.72)] via-[rgba(37,24,14,0.2)] to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary shadow-sm">
                    Featured story
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <div className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    {lead.category}
                  </div>
                  <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                    <Link href={`/blog/${lead.slug}`} className="hover:text-primary">
                      {lead.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-base leading-7 text-muted-foreground">{lead.deck}</p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span>{lead.author}</span>
                    <span>{formatBlogDate(lead.publishedAt)}</span>
                    <span>{lead.readTime}</span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {lead.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-3 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${lead.slug}`}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Read story
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </article>

            <div className="grid gap-6">
              <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  What you&apos;ll find here
                </p>
                <div className="mt-5 grid gap-3">
                  {[
                    "How Jamii designs and improves paper products for real everyday use",
                    "Training updates from schools, caregivers, and community programs",
                    "Lessons from workshop practice, quality control, and production",
                    "Stories about partnerships, sustainability, and local impact",
                  ].map((item) => (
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
                  Browse by topic
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-full border bg-background px-4 py-2 text-sm font-medium text-foreground/80"
                    >
                      {category}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                  Each topic reflects a real part of Jamii&apos;s work, from product
                  making and packaging to training, school programs, and community partnerships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Featured Stories
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              A closer look at the ideas, people, and work behind Jamii Products.
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {topStories.map((post) => (
            <article
              key={post.slug}
              className="overflow-hidden rounded-[2rem] border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  <span>{post.category}</span>
                  <span className="text-muted-foreground">{formatBlogDate(post.publishedAt)}</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold leading-tight">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Read article
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y bg-card/70">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-block rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
                Latest Stories
              </span>
              <div className="mt-8 grid gap-5">
                {latest.map((post) => (
                  <article
                    key={post.slug}
                    className="grid gap-0 overflow-hidden rounded-[2rem] border bg-card shadow-sm md:grid-cols-[0.38fr_0.62fr]"
                  >
                    <div className="relative min-h-[220px] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.coverImage}
                        alt={post.coverAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        <span>{post.category}</span>
                        <span className="text-muted-foreground">{post.readTime}</span>
                      </div>
                      <h3 className="mt-4 text-2xl font-bold leading-tight">
                        <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {post.deck}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-3 py-1 text-xs font-medium text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                        <span>{post.author}</span>
                        <span>{formatBlogDate(post.publishedAt)}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  Why these stories matter
                </p>
                <div className="mt-5 grid gap-3">
                  {[
                    "They show how product quality starts with careful process and practical thinking.",
                    "They connect Jamii training to real learners, families, schools, and local opportunity.",
                    "They help visitors understand that Jamii is building both products and community impact.",
                  ].map((item) => (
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
                  Start here
                </p>
                <div className="mt-5 space-y-4">
                  {posts.slice(0, 4).map((post, index) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group block rounded-2xl border bg-background px-4 py-4 transition hover:border-primary/35 hover:bg-secondary/45"
                    >
                      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        Post {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="mt-2 text-base font-semibold leading-6 group-hover:text-primary">
                        {post.title}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
