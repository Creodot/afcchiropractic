import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Breadcrumbs } from "@/components/blocks";
import { BlogBody } from "@/components/BlogBody";
import { PostCard } from "@/components/BlogCards";
import { Button, JsonLd } from "@/components/ui";
import { blogPosts, formatDate, getPost, postImage, readingMinutes, relatedPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { blogPostingSchema } from "@/lib/schema";

export const instant = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle ?? p.title, description: p.description, path: `/blog/${p.slug}`, ownImage: true, publishedTime: p.date });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const img = postImage(p);
  const related = relatedPosts(p);
  const crumbs = [
    { name: "Blog", href: "/blog" },
    { name: p.title, href: `/blog/${p.slug}` },
  ];

  return (
    <>
      <article>
        <header className="container-x pt-[calc(var(--header-h)+2rem)] pb-10 lg:pt-[calc(var(--header-h)+4rem)] lg:pb-14">
          <Breadcrumbs items={crumbs} />
          <nav aria-label="Breadcrumb" data-reveal className="mb-7 flex items-center gap-1.5 text-sm text-muted">
            <Link href="/" className="hover:text-red">
              Home
            </Link>
            <ChevronRight className="size-3.5 opacity-60" />
            <Link href="/blog" className="hover:text-red">
              Blog
            </Link>
          </nav>
          <div className="max-w-4xl">
            <p className="eyebrow mb-5" data-reveal>
              <time dateTime={p.date}>{formatDate(p.date)}</time> · {readingMinutes(p)} min read
            </p>
            <h1 data-split="load" className="display text-balance text-[2.25rem] sm:text-[3rem] lg:text-[3.75rem]">
              {p.title}
            </h1>
            <p data-reveal className="mt-6 text-[15px] text-muted">
              By the AFC Chiropractors at {site.name}
            </p>
          </div>
          <div className="stage mt-10 p-2 lg:mt-14">
            <div data-clip="load" className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-sand sm:aspect-[2/1]">
              <Image src={img.src} alt={img.alt} fill priority sizes="(min-width:1440px) 1344px, 100vw" className="object-cover" />
            </div>
          </div>
        </header>

        <div className="container-x grid gap-12 pb-20 lg:grid-cols-12 lg:pb-28">
          <div className="lg:col-span-8 xl:col-span-7">
            <BlogBody blocks={p.blocks} />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9 xl:col-start-9">
            <div data-reveal className="rounded-[var(--radius-xl2)] border border-ink/10 bg-white/60 p-6 lg:sticky lg:top-28">
              <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-muted">Talk to a provider</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                Nine Phoenix-area clinics, most insurance accepted. Tell us what’s going on and we’ll find you a time.
              </p>
              <Button href="/book" className="mt-6 w-full justify-between">
                Book a visit
              </Button>
              <Button href={`tel:${site.phones.newPatients.tel}`} variant="outline" icon={false} className="mt-2.5 w-full">
                Call {site.phones.newPatients.label}
              </Button>
            </div>
          </aside>
        </div>
      </article>

      <section className="bg-bone-2 py-16 lg:py-24">
        <div className="container-x">
          <div data-reveal className="flex flex-col gap-6 rounded-[var(--radius-xl2)] bg-ink p-8 text-white sm:flex-row sm:items-center sm:justify-between lg:p-12">
            <div>
              <h2 className="text-3xl font-medium leading-[1.05] tracking-[-0.035em] lg:text-[2.5rem]">
                Ready to feel better? <span className="text-white/45">Let’s start with a visit.</span>
              </h2>
              <p className="mt-3 max-w-lg text-white/65">An exam and consultation with our chiropractic and medical team, at the clinic closest to you.</p>
            </div>
            <Button href="/book" size="lg" className="shrink-0">
              Book a visit
            </Button>
          </div>

          <div className="mt-16 flex items-end justify-between gap-6 lg:mt-20">
            <h2 data-split className="display text-[2rem] lg:text-[2.75rem]">
              Keep <em>reading</em>
            </h2>
            <Button href="/blog" variant="ghost">
              All articles
            </Button>
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger>
            {related.map((r) => (
              <li key={r.slug}>
                <PostCard post={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd
        data={blogPostingSchema({ slug: p.slug, title: p.title, description: p.description, date: p.date, image: img.src })}
      />
    </>
  );
}
