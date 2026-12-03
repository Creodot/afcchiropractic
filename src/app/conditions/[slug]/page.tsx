import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CtaBand, FaqList, faqSchema, CheckList } from "@/components/blocks";
import { Button, JsonLd, SectionHeading } from "@/components/ui";
import { conditions, getCondition } from "@/lib/conditions";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";

// Every slug is prerendered at build time; the whole page is URL-specific, so there's no shared shell to stream.
export const instant = false;

export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/conditions/[slug]">): Promise<Metadata> {
  const c = getCondition((await params).slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.metaDescription,
    alternates: { canonical: `/conditions/${c.slug}` },
    openGraph: { title: c.title, description: c.metaDescription },
  };
}

export default async function ConditionPage({ params }: PageProps<"/conditions/[slug]">) {
  const c = getCondition((await params).slug);
  if (!c) notFound();
  const treatments = c.treatments.map(getService).filter((s) => s !== undefined);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Conditions", href: "/conditions" },
          { name: c.name, href: `/conditions/${c.slug}` },
        ]}
        eyebrow={c.group}
        title={c.title}
        intro={c.summary}
      >
        <Button href="/book">Book an evaluation</Button>
        <Button href={`tel:${site.phones.newPatients.tel}`} variant="outline" icon={false}>
          Call {site.phones.newPatients.label}
        </Button>
      </PageHero>

      <section className="container-x pb-12">
        <div data-reveal className="prose-afc max-w-4xl space-y-0 text-xl leading-relaxed text-ink-soft lg:text-2xl lg:leading-[1.45]">
          {c.intro.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div>
          <h2 data-split className="display text-4xl lg:text-5xl">
            Common <em>symptoms</em>
          </h2>
          <div className="mt-8">
            <CheckList items={c.symptoms} columns={1} />
          </div>
        </div>
        <div>
          <h2 data-split className="display text-4xl lg:text-5xl">
            What can <em>cause it</em>
          </h2>
          <div className="mt-8">
            <CheckList items={c.causes} columns={1} />
          </div>
        </div>
      </section>

      <section className="bg-bone-2/70 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we help"
            title={
              <>
                Treatments for <em>{c.name.toLowerCase()}</em>
              </>
            }
            intro="Your plan depends on your evaluation. These are the services most often involved."
          />
          <div data-reveal-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {treatments.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group overflow-hidden rounded-[var(--radius-xl2)] bg-bone">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={s.image} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <span className="text-lg font-medium">{s.name}</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="FAQ" title={<>Good to <em>know</em></>} />
        </div>
        <div className="lg:col-span-7">
          <FaqList faqs={c.faqs} />
        </div>
        <JsonLd data={faqSchema(c.faqs)} />
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: c.title,
          url: `${site.url}/conditions/${c.slug}`,
          about: { "@type": "MedicalCondition", name: c.name, signOrSymptom: c.symptoms.map((s) => ({ "@type": "MedicalSignOrSymptom", name: s })) },
          publisher: { "@id": `${site.url}/#org` },
        }}
      />
      <CtaBand />
    </>
  );
}
