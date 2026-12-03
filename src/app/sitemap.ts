import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { services } from "@/lib/services";
import { conditions } from "@/lib/conditions";
import { locations } from "@/lib/locations";
import { blogPosts, postImage } from "@/lib/blog";

type Entry = MetadataRoute.Sitemap[number];

/** Every indexable page, with the same absolute URL its canonical tag uses. */
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly", images?: string[]): Entry => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
    ...(images && { images: images.map((src) => absoluteUrl(src)) }),
  });
  return [
    u("/", 1, "weekly"),
    u("/locations", 0.9),
    ...locations.map((l) => u(`/locations/${l.slug}`, 0.9, "monthly", [l.image])),
    u("/book", 0.8),
    u("/services", 0.8),
    ...services.map((s) => u(`/services/${s.slug}`, 0.8, "monthly", [s.image])),
    u("/conditions", 0.7),
    ...conditions.map((c) => u(`/conditions/${c.slug}`, 0.7)),
    u("/insurance", 0.7),
    u("/team", 0.6),
    u("/about", 0.6),
    u("/blog", 0.6, "weekly"),
    ...blogPosts.map((p) => ({ ...u(`/blog/${p.slug}`, 0.5, "yearly", [postImage(p).src]), lastModified: p.date })),
  ];
}
