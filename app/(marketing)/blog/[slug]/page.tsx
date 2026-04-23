import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  formatBlogDate,
  getAllBlogPosts,
  getBlogPostBySlug,
} from "@/lib/blog";
import { createPageMetadata } from "@/lib/site";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const BLOG_HERO_IMAGE = "/about/Built%20on%20people%20and%20process.jpg";
const BLOG_HERO_ALT = "Jamii Products workshop and team process";

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | Jamii Products",
    };
  }

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    type: "article",
    keywords: post.tags,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const relatedPosts = getAllBlogPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  return (
    <div>
      <section className="bg-gradient-to-br from-[--jamii-cream,oklch(0.96_0.025_85)] via-card to-[--jamii-tan,oklch(0.85_0.05_75)]/30">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="size-4" />
            Back to blog
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
            <div>
              <div className="inline-flex rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {post.category}
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                {post.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
                {post.deck}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span>{post.author}</span>
                <span>{formatBlogDate(post.publishedAt)}</span>
                <span>{post.readTime}</span>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border bg-card shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BLOG_HERO_IMAGE}
                alt={BLOG_HERO_ALT}
                className="h-full min-h-[320px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_0.25fr]">
          <article className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-10">
            <div className="max-w-3xl">
              <p className="text-lg leading-8 text-foreground/85">{post.excerpt}</p>

              <div className="mt-8 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border bg-[--jamii-cream,oklch(0.96_0.025_85)] px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-10 space-y-10">
                {post.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="text-2xl font-bold tracking-tight">{section.heading}</h2>
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-base leading-8 text-muted-foreground">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border bg-card p-6 shadow-sm md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Key takeaways
              </p>
              <div className="mt-5 grid gap-3">
                {post.highlights.map((item) => (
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
                Continue reading
              </p>
              <div className="mt-5 space-y-4">
                {relatedPosts.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group block rounded-2xl border bg-background px-4 py-4 transition hover:border-primary/35 hover:bg-secondary/45"
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {item.category}
                    </div>
                    <div className="mt-2 text-base font-semibold leading-6 group-hover:text-primary">
                      {item.title}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Read article
                      <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
