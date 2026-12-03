import { posts } from "./blog-posts";

/**
 * The AFC blog, carried over from the old Weebly site (/afc-blog). Post content lives in blog-posts.ts.
 *
 * Bodies are structured blocks, not HTML. Text inside a block may use three inline marks:
 * **bold**, _italic_ and [link text](href). Internal links are root-relative new-site paths.
 */

export type BlogImage = { src: string; alt: string; width: number; height: number };

export type BlogBlock =
  | { type: "heading"; text: string; /** 3 = a minor sub-heading; defaults to 2. */ level?: 2 | 3 }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | ({ type: "image"; caption?: string } & BlogImage)
  | { type: "quote"; text: string }
  /** A call-to-action button from the original post. */
  | { type: "button"; label: string; href: string };

export type BlogPost = {
  /** Same slug as on the old site, so /afc-blog/<slug> redirects to /blog/<slug>. */
  slug: string;
  title: string;
  /** Shorter <title> when `title` is too long for search results. */
  seoTitle?: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** Meta description (≤ 160 chars). */
  description: string;
  /** Card teaser. */
  excerpt: string;
  /** Lead image, shown in the hero and on cards. */
  image?: BlogImage;
  blocks: BlogBlock[];
};

/** Every post, newest first. */
export const blogPosts: BlogPost[] = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

/** Card and hero image, with a clinic photo for any post that has none. */
export function postImage(p: BlogPost): BlogImage {
  if (p.image) return p.image;
  const allergy = /allerg/i.test(p.slug);
  return {
    src: allergy ? "/photos/allergy-testing.jpg" : "/photos/chiro-adjustment.jpg",
    alt: p.title,
    width: 1600,
    height: 1067,
  };
}

const topic = (p: BlogPost) => (/allerg|getting-sick/.test(p.slug) ? "allergy" : "care");

/** Up to `n` other posts on the same broad topic, closest in date first. */
export function relatedPosts(post: BlogPost, n = 3): BlogPost[] {
  const t = Date.parse(post.date);
  return blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort(
      (a, b) =>
        Number(topic(b) === topic(post)) - Number(topic(a) === topic(post)) ||
        Math.abs(Date.parse(a.date) - t) - Math.abs(Date.parse(b.date) - t),
    )
    .slice(0, n);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Plain text of an inline-marked string. */
export const plainText = (s: string) =>
  s
    .replace(/\[((?:[^[\]]|\[[^\]]*\])*)\]\([^)\s]*\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/(^|[^A-Za-z0-9])_(.+?)_(?![A-Za-z0-9])/g, "$1$2");

/** Rounded-up minutes at ~230 words per minute. */
export function readingMinutes(p: BlogPost): number {
  const words = p.blocks
    .flatMap((b) => ("text" in b ? [b.text] : b.type === "list" ? b.items : []))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 230));
}
