import { notFound } from "next/navigation";
import { getLocation, locations } from "@/lib/locations";
import { clinicOgImage, ogContentType, ogSize } from "@/lib/og";
import { localSeoFor } from "@/lib/seo";

export const alt = "AFC Physical Medicine & Chiropractic clinic";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const l = getLocation((await params).slug);
  if (!l) notFound();
  return clinicOgImage({ name: l.name, place: localSeoFor(l).place, street: l.street, locality: l.locality, phone: l.phone.label, image: l.image });
}
