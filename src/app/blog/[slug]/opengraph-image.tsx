import { notFound } from "next/navigation";
import { blogPosts, formatDate, getPost, readingMinutes } from "@/lib/blog";
import { ogContentType, ogSize, postOgImage } from "@/lib/og";

export const alt = "Article from the AFC Physical Medicine & Chiropractic blog";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return postOgImage({ title: p.title, note: `${formatDate(p.date)} · ${readingMinutes(p)} min read` });
}
