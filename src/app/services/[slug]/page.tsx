import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import clsx from "clsx";
import { ArrowUpRight, Info } from "lucide-react";
import { PageHero, FaqList, faqSchema, CheckList } from "@/components/blocks";
import { Button, JsonLd, SectionHeading } from "@/components/ui";
import { getService, services } from "@/lib/services";
import { locations } from "@/lib/locations";
import { site } from "@/lib/site";
import { detailMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";

// Every slug is prerendered at build time; the whole page is URL-specific, so there's no shared shell to stream.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return detailMetadata(`/services/${s.slug}`, s.title, s.metaDescription);
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const at = locations.filter((l) => l.services.includes(s.slug));
  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);
  const threeCols = s.includes.length % 3 === 0;
  const spanLast = !threeCols && s.includes.length % 2 === 1;

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Services", href: "/services" },
          { name: s.name, href: `/services/${s.slug}` },
        ]}
        eyebrow={s.tagline}
        title={s.title}
        intro={s.summary}
        image={s.image}
        imageAlt={`${s.name} at AFC Physical Medicine & Chiropractic`}
      >
        <Button href={`/book?service=${s.slug}`}>Book an appointment</Button>
        <Button href={`tel:${site.phones.newPatients.tel}`} variant="outline" icon={false}>
          Call {site.phones.newPatients.label}
        </Button>
      </PageHero>

      <section className="container-x grid gap-12 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <div data-reveal className="prose-afc space-y-0 text-xl leading-relaxed text-ink-soft lg:text-2xl lg:leading-[1.45]">
            {s.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          {s.note && (
            <p data-reveal className="mt-8 flex items-start gap-3 rounded-2xl bg-bone-2 p-5 text-[15px] text-ink-soft">
              <Info className="mt-0.5 size-4 shrink-0 text-red" /> {s.note}
            </p>
          )}
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <div data-reveal className="rounded-[var(--radius-xl2)] border border-ink/10 bg-white/60 p-6 lg:sticky lg:top-28">
            <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-muted">{at.length ? "Available at" : "Where to start"}</h2>
            {at.length ? (
              <ul className="mt-4 divide-y divide-ink/10">
                {at.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/locations/${l.slug}`} className="group flex items-center justify-between py-3">
                      <span className="font-medium group-hover:text-red">{l.name}</span>
                      <span className="text-sm text-muted">{l.phone.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                Ask about {s.name.toLowerCase()} at your visit, or call {site.phones.newPatients.label} and we’ll point you to the right clinic.
              </p>
            )}
            <Button href={`/book?service=${s.slug}`} className="mt-6 w-full justify-between">
              Request a visit
            </Button>
          </div>
        </aside>
      </section>

      <section className="bg-bone-2 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={s.name} title={s.includesTitle} />
          <div
            data-reveal-stagger
            className={clsx(
              "mt-12 grid gap-px overflow-hidden rounded-[var(--radius-xl2)] border border-line bg-line sm:grid-cols-2",
              threeCols && "lg:grid-cols-3",
            )}
          >
            {s.includes.map((it, i) => (
              <div
                key={it.title}
                className={clsx("bg-white p-6 lg:p-8", spanLast && i === s.includes.length - 1 && "sm:col-span-2")}
              >
                <span className="font-mono text-xs text-red">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-medium tracking-[-0.01em] lg:text-2xl">{it.title}</h3>
                {it.body && <p className="mt-2 leading-relaxed text-muted">{it.body}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <SectionHeading title={s.helpsWithTitle} />
        </div>
        <div className="lg:col-span-7">
          <CheckList items={s.helpsWith} />
        </div>
      </section>

      {s.sections?.map((sec) => (
        <section key={sec.title} className="container-x grid gap-12 border-t border-line py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <SectionHeading title={sec.title} />
          </div>
          <div className="lg:col-span-7">
            {sec.body && (
              <p data-reveal className="mb-8 text-lg leading-relaxed text-ink-soft">
                {sec.body}
              </p>
            )}
            <CheckList items={sec.items} />
          </div>
        </section>
      ))}

      {s.faqs.length > 0 && (
        <section className="container-x grid gap-12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="FAQ" title={<>Common <em>questions</em></>} />
          </div>
          <div className="lg:col-span-7">
            <FaqList faqs={s.faqs} />
          </div>
          <JsonLd data={faqSchema(s.faqs)} />
        </section>
      )}

      <section className="container-x py-16">
        <h2 className="mb-8 text-2xl font-medium tracking-[-0.02em]">Related treatments</h2>
        <div className="grid gap-4 sm:grid-cols-3" data-reveal-stagger>
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="group flex items-center gap-4 rounded-2xl border border-ink/10 p-3 pr-5 hover:border-ink/30">
              <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                <Image src={o.image} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <span className="flex-1 font-medium">{o.name}</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
            </Link>
          ))}
        </div>
      </section>

      <JsonLd data={serviceSchema(s)} />
    </>
  );
}
