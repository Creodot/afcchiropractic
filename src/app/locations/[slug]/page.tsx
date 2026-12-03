import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail, MapPin, Navigation, ParkingSquare, Phone, Printer } from "lucide-react";
import { Breadcrumbs, FaqList, faqSchema } from "@/components/blocks";
import { Button, JsonLd, SectionHeading } from "@/components/ui";
import { OpenStatus } from "@/components/client-bits";
import { fullAddress, getLocation, locations, mapsUrl, weeklyHours } from "@/lib/locations";
import { getService } from "@/lib/services";
import { teamAt } from "@/lib/team";
import { clinicSchema } from "@/lib/schema";
import { conditions } from "@/lib/conditions";
import { localSeoFor, locationMetadata } from "@/lib/seo";

// Every slug is prerendered at build time; the whole page is URL-specific, so there's no shared shell to stream.
export const instant = false;

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const l = getLocation((await params).slug);
  if (!l) return {};
  return locationMetadata(l);
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const l = getLocation((await params).slug);
  if (!l) notFound();
  const hours = weeklyHours(l).filter((h) => h.day !== "Sa" && h.day !== "Su");
  const people = teamAt(l.slug);
  const svc = l.services.map(getService).filter((s) => s !== undefined);
  const { place, areaServed } = localSeoFor(l);
  const faqs = [
    {
      q: `Where is the AFC chiropractor in ${place}, AZ?`,
      a: `AFC ${l.name} is at ${fullAddress(l)}. Our chiropractors and medical providers see patients from ${areaServed.slice(0, -1).join(", ")} and ${areaServed.at(-1)}. Call ${l.phone.label} for directions or to schedule.`,
    },
    {
      q: `What services are available at AFC ${l.name}?`,
      a: `Our ${l.name} clinic offers ${svc.map((s) => s.name.toLowerCase()).join(", ")}. Contact our team to learn more about available options.`,
    },
    {
      q: `Does AFC ${l.name} accept insurance?`,
      a: "Our team can help verify applicable insurance benefits. Coverage depends on your policy and the services received. We also accept HSA, FSA and CareCredit.",
    },
    {
      q: "How do I schedule an appointment?",
      a: `You can request an appointment online and select ${l.name} as your clinic, or call our ${l.name} team at ${l.phone.label}.`,
    },
    {
      q: "What should I expect at my first appointment?",
      a: "Your first appointment generally includes a discussion of your concerns and health history, followed by an appropriate evaluation. Your provider explains the findings and recommended next steps.",
    },
  ];
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`AFC Physical Medicine & Chiropractic, ${fullAddress(l)}`)}&z=15&output=embed`;

  return (
    <>
      <section className="container-x pt-[calc(var(--header-h)+2rem)] pb-14 lg:pt-[calc(var(--header-h)+4rem)] lg:pb-20">
        <Breadcrumbs
          items={[
            { name: "Locations", href: "/locations" },
            { name: l.name, href: `/locations/${l.slug}` },
          ]}
        />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5" data-reveal>
              AFC {l.name} · {l.region}
            </p>
            <h1 data-split="load" className="display text-balance text-[2.75rem] sm:text-6xl lg:text-[5.5rem]">
              Chiropractic & physical medicine in <em>{`${l.area}, AZ.`}</em>
            </h1>
            <p data-reveal className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft lg:text-xl">
              {l.intro}
            </p>
            <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={`/book?location=${l.slug}`}>Book at {l.name}</Button>
              <Button href={`tel:${l.phone.tel}`} variant="outline" icon={false}>
                <Phone className="mr-2 size-4" /> {l.phone.label}
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div data-clip="load" className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-xl2)] bg-sand lg:aspect-[4/5]">
              <Image src={l.image} alt={`AFC Physical Medicine & Chiropractic clinic in ${place}, AZ`} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Visit info */}
      <section className="container-x grid gap-4 pb-16 lg:grid-cols-12 lg:pb-24">
        <div data-reveal className="stage p-6 lg:col-span-5 lg:p-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-medium tracking-[-0.02em]">Clinic hours</h2>
            <OpenStatus hours={l.hours} className="text-ink-soft" />
          </div>
          <table className="mt-8 w-full text-[15px]">
            <tbody>
              {hours.map((h) => (
                <tr key={h.day} className="border-t border-line">
                  <th scope="row" className="py-3.5 text-left font-normal text-muted">
                    {h.name}
                  </th>
                  <td className="py-3.5 text-right">{h.label}</td>
                </tr>
              ))}
              <tr className="border-t border-line">
                <th scope="row" className="py-3.5 text-left font-normal text-muted">
                  Sat – Sun
                </th>
                <td className="py-3.5 text-right">Closed</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div data-reveal className="flex flex-col rounded-[var(--radius-xl2)] border border-ink/10 bg-white/60 p-6 lg:col-span-3 lg:p-8">
          <h2 className="text-2xl font-medium tracking-[-0.02em]">Visit us</h2>
          <ul className="mt-6 space-y-4 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-red" />
              <address className="not-italic">
                {l.street}
                <br />
                {l.locality}, AZ {l.postalCode}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-red" />
              <a href={`tel:${l.phone.tel}`} className="hover:text-red">
                {l.phone.label}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-red" />
              <a href={`mailto:${l.email}`} className="break-all hover:text-red">
                {l.email}
              </a>
            </li>
            <li className="flex gap-3 text-ink-soft">
              <Printer className="mt-0.5 size-4 shrink-0 text-muted" /> Fax {l.fax}
            </li>
            {l.reservedParking !== false && (
              <li className="flex gap-3 text-ink-soft">
                <ParkingSquare className="mt-0.5 size-4 shrink-0 text-muted" /> Reserved patient parking
              </li>
            )}
          </ul>
          <a
            href={mapsUrl(l)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-ink/15 pt-0 text-sm hover:border-ink max-lg:mt-8"
          >
            <Navigation className="size-4" /> Get directions
          </a>
        </div>
        <div data-reveal className="relative min-h-[320px] overflow-hidden rounded-[var(--radius-xl2)] bg-sand lg:col-span-4">
          <iframe
            title={`Map of AFC ${l.name}`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full grayscale-[0.4]"
          />
        </div>
      </section>

      {/* Team */}
      {people.length > 0 && (
        <section className="container-x pb-20 lg:pb-28">
          <SectionHeading
            eyebrow={`AFC ${l.name} care team`}
            title={
              <>
                Meet your <em>providers.</em>
              </>
            }
          />
          <div data-reveal-stagger className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {people.map((m) => (
              <figure key={m.name}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
                  <Image src={m.image} alt={`${m.name}, ${m.credentials} — ${m.role} at AFC ${l.name}`} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover object-top" />
                </div>
                <figcaption className="mt-3">
                  <span className="block font-medium">
                    {m.name}, {m.credentials}
                  </span>
                  <span className="text-sm text-muted">{m.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Services */}
      <section className="bg-bone-2 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Services at this clinic" title={<>What we offer in <em>{l.area}</em></>} />
          <div data-reveal-stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {svc.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-3 pr-5 transition-colors hover:border-ink/25">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                  <Image src={s.image} alt="" fill sizes="80px" className="object-cover" />
                </span>
                <span className="flex-1">
                  <span className="block text-lg font-medium">{s.name}</span>
                  <span className="text-sm text-muted">{s.tagline}</span>
                </span>
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="FAQ" title={<>AFC {l.name}, <em>answered.</em></>} />
        </div>
        <div className="lg:col-span-7">
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="container-x pb-12">
        <h2 className="mb-6 text-sm font-medium uppercase tracking-[0.14em] text-muted">
          Conditions we commonly evaluate at AFC {l.name}
        </h2>
        <div className="flex flex-wrap gap-2">
          {conditions.map((c) => (
            <Link key={c.slug} href={`/conditions/${c.slug}`} className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:border-ink hover:bg-ink hover:text-bone">
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="container-x pb-8">
        <h2 className="mb-6 text-sm font-medium uppercase tracking-[0.14em] text-muted">Other nearby clinics</h2>
        <div className="flex flex-wrap gap-2">
          {locations
            .filter((o) => o.slug !== l.slug)
            .sort((a, b) => Number(b.region === l.region) - Number(a.region === l.region))
            .map((o) => (
              <Link key={o.slug} href={`/locations/${o.slug}`} className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:border-ink hover:bg-ink hover:text-bone">
                {o.name}
              </Link>
            ))}
        </div>
      </section>

      <JsonLd data={[clinicSchema(l), faqSchema(faqs)]} />
    </>
  );
}
