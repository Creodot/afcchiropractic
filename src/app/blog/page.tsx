import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/blocks";
import { JsonLd } from "@/components/ui";
import { PostCard } from "@/components/BlogCards";
import { blogPosts, formatDate, postImage, type BlogPost } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { blogSchema, webPageSchema } from "@/lib/schema";

const description =
  "Chiropractic, pain relief, injury recovery and allergy articles from the providers at AFC Physical Medicine & Chiropractic's Phoenix-area clinics.";

export const metadata: Metadata = pageMetadata({
  title: "Chiropractic & Wellness Blog",
  description,
  path: "/blog",
});

export default function BlogIndexPage() {
  const [latest, ...rest] = blogPosts;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Blog", href: "/blog" }]}
        eyebrow="AFC Blog"
        title={
          <>
            Notes on pain, recovery <em>and feeling well.</em>
          </>
        }
        intro="Straight answers from our chiropractors and medical providers on back and joint pain, injuries, posture, allergies and what to expect from care."
      />

      <section className="container-x pb-16 lg:pb-24">
        <FeaturedCard post={latest} />
        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3" data-reveal-stagger>
          {rest.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </section>

      <JsonLd data={webPageSchema({ path: "/blog", name: "AFC Chiropractic Blog", description, type: "CollectionPage" })} />
      <JsonLd data={blogSchema(blogPosts)} />
    </>
  );
}

function FeaturedCard({ post }: { post: BlogPost }) {
  const img = postImage(post);
  return (
    <Link href={`/blog/${post.slug}`} className="group grid gap-8 border-t border-ink/10 pt-10 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className="stage p-2 lg:col-span-7">
        <div data-clip className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-sand">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(min-width:1024px) 55vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
          />
        </div>
      </div>
      <div className="lg:col-span-5" data-reveal>
        <p className="eyebrow">Latest · {formatDate(post.date)}</p>
        <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.08] tracking-[-0.035em] transition-colors group-hover:text-red lg:text-[2.75rem]">
          {post.title}
        </h2>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">{post.excerpt}</p>
        <span className="mt-7 inline-flex items-center gap-2 font-medium">
          Read the article
          <span className="grid size-9 place-items-center rounded-full border border-ink/15 transition-[transform,background-color,color] duration-500 group-hover:rotate-45 group-hover:bg-red group-hover:text-white">
            <ArrowUpRight className="size-4" />
          </span>
        </span>
      </div>
    </Link>
  );
}
