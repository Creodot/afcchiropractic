import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { Button, JsonLd } from "./ui";
import { Contours } from "./Contours";
import { ClinicMap } from "./ClinicMap";
import { site } from "@/lib/site";
import type { Faq } from "@/lib/services";

export function FaqList({ faqs, className }: { faqs: Faq[]; className?: string }) {
  return (
    <div className={clsx("divide-y divide-ink/10 border-y border-ink/10", className)} data-reveal-stagger>
      {faqs.map((f) => (
        <details key={f.q} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-medium leading-snug tracking-[-0.01em] lg:text-xl">
            {f.q}
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-[transform,background-color] duration-500 group-open:rotate-45 group-open:bg-ink group-open:text-bone">
              <Plus className="size-4" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: all.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: `${site.url}${c.href === "/" ? "" : c.href}`,
        })),
      }}
    />
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="container-x pt-[calc(var(--header-h)+2rem)] pb-14 lg:pt-[calc(var(--header-h)+4rem)] lg:pb-24">
      <Breadcrumbs items={crumbs} />
      <div className={clsx("grid gap-10", image && "lg:grid-cols-12 lg:items-center")}>
        <div className={clsx(image && "lg:col-span-7")}>
          {eyebrow && (
            <p className="eyebrow mb-5" data-reveal>
              {eyebrow}
            </p>
          )}
          <h1 data-split="load" className="display text-balance text-[2.5rem] sm:text-[3.25rem] lg:text-[4.25rem]">
            {title}
          </h1>
          {intro && (
            <p data-reveal className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft lg:text-xl">
              {intro}
            </p>
          )}
          {children && (
            <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
              {children}
            </div>
          )}
        </div>
        {image && (
          <div className="lg:col-span-5">
            <div className="stage p-2">
              <div data-clip="load" className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-sand sm:aspect-[16/11] lg:aspect-[1/1]">
                <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaBand({
  title = (
    <>
      Your first visit, <em>made simple.</em>
    </>
  ),
  body = "Exam, consultation, X-rays if needed, and a clear plan — with your insurance verified before you commit.",
}: {
  title?: ReactNode;
  body?: string;
}) {
  return (
    <section className="container-x py-16 lg:py-24">
      <div data-reveal className="stage px-6 py-12 sm:px-10 lg:px-16 lg:py-20">
        <Contours className="absolute inset-0 -z-10 size-full text-ink/[0.07]" lines={22} />
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 data-split className="display text-balance text-[2rem] sm:text-[2.75rem] lg:text-[3.5rem]">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-[17px] text-ink-soft">{body}</p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Button href="/book" size="lg">
              Book an appointment
            </Button>
            <a href={`tel:${site.phones.newPatients.tel}`} className="text-center text-[14px] text-muted hover:text-ink lg:text-right">
              or call {site.phones.newPatients.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CheckList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul data-reveal-stagger className={clsx("grid gap-x-8", columns === 2 && "sm:grid-cols-2")}>
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3 border-b border-ink/10 py-3.5 text-[15.5px]">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-red" />
          {i}
        </li>
      ))}
    </ul>
  );
}

export function SectionLine({ title, sub, link }: { title: string; sub: string; link: { href: string; label: string } }) {
  return (
    <div className="hairline flex flex-col gap-4 pt-8 sm:flex-row sm:items-end sm:justify-between lg:pt-12">
      <h2 data-split className="display text-[1.9rem] lg:text-[2.6rem]">
        {title} <em>{sub}</em>
      </h2>
      <Link data-reveal href={link.href} className="inline-flex shrink-0 items-center gap-1 text-[14px] font-medium text-ink hover:text-red">
        {link.label} <ArrowRight className="size-3.5" />
      </Link>
    </div>
  );
}

export function NearbyClinics({
  title = "Nine clinics.",
  sub = "One around the corner.",
  link,
}: {
  title?: string;
  sub?: string;
  link: { href: string; label: string };
}) {
  return (
    <section className="container-x py-14 lg:py-24">
      <SectionLine title={title} sub={sub} link={link} />
      <div data-reveal className="mt-8 lg:mt-10">
        <ClinicMap />
      </div>
    </section>
  );
}
