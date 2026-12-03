import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { conditions } from "@/lib/conditions";
import { locations } from "@/lib/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: `${site.url}${path}`,
    changeFrequency,
    priority,
  });
  return [
    u("", 1, "weekly"),
    u("/book", 0.9),
    u("/locations", 0.9),
    ...locations.map((l) => u(`/locations/${l.slug}`, 0.9)),
    u("/services", 0.8),
    ...services.map((s) => u(`/services/${s.slug}`, 0.8)),
    u("/conditions", 0.7),
    ...conditions.map((c) => u(`/conditions/${c.slug}`, 0.7)),
    u("/insurance", 0.7),
    u("/team", 0.6),
    u("/about", 0.5),
  ];
}
