import { notFound } from "next/navigation";
import { conditions, getCondition } from "@/lib/conditions";
import { getService } from "@/lib/services";
import { ogContentType, ogSize, topicOgImage } from "@/lib/og";

export const alt = "Condition treated at AFC Physical Medicine & Chiropractic";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCondition((await params).slug);
  if (!c) notFound();
  const image = getService(c.treatments[0])?.image ?? "/photos/chiro-adjustment.jpg";
  return topicOgImage({ eyebrow: "Condition we treat", name: c.name, sub: c.summary, image });
}
