import { notFound } from "next/navigation";
import { getService, services } from "@/lib/services";
import { ogContentType, ogSize, topicOgImage } from "@/lib/og";

export const alt = "AFC Physical Medicine & Chiropractic service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  return topicOgImage({ eyebrow: "Service", name: s.name, sub: s.tagline, image: s.image });
}
