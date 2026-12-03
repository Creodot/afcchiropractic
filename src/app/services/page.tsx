import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/blocks";
import { Button, JsonLd } from "@/components/ui";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { itemListSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Chiropractic & Physical Medicine Services in AZ",
  description:
    "Chiropractic care, physical rehabilitation, sports medicine, accident & injury care, trigger point therapy and allergy testing at 9 AFC clinics in Arizona.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        eyebrow="Treatments"
        title={
          <>
            Care that works <em>together.</em>
          </>
        }
        intro="Chiropractic, medical and rehabilitative services under one roof — combined into a single plan built around your goals."
      >
        <Button href="/book">Book an appointment</Button>
      </PageHero>

      <section className="container-x pb-16">
        <div className="grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger>
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl2)] bg-sand">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-bone/90 px-3 py-1 font-mono text-xs">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:text-red">{s.name}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.summary}</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-[transform,background-color,color] duration-500 group-hover:rotate-45 group-hover:bg-ink group-hover:text-bone">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <JsonLd data={itemListSchema("AFC services and treatments", services.map((s) => ({ name: s.name, href: `/services/${s.slug}` })))} />
    </>
  );
}
