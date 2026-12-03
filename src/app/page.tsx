import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Phone } from "lucide-react";
import { JsonLd } from "@/components/ui";
import { FaqList, faqSchema } from "@/components/blocks";
import { Carousel } from "@/components/Carousel";
import { HeroSearch } from "@/components/HeroSearch";
import { LineArt, serviceMotif } from "@/components/LineArt";
import { services } from "@/lib/services";
import { homeFaqs, site } from "@/lib/site";
import { FirstVisitSteps } from "@/components/FirstVisitSteps";
import { withBasePath } from "@/lib/base-path";

const insurers = [
  { name: "Aetna", logo: "aetna", h: "h-7" },
  { name: "Blue Cross Blue Shield", logo: "bcbs", h: "h-9" },
  { name: "Cigna", logo: "cigna", h: "h-10" },
  { name: "UnitedHealthcare", logo: "unitedhealthcare", h: "h-9" },
  { name: "Medicare", logo: "medicare", h: "h-6" },
  { name: "AHCCCS" },
  { name: "Oscar", logo: "oscar", h: "h-7" },
  { name: "TRICARE", logo: "tricare", h: "h-10" },
  { name: "TriWest" },
  { name: "Devoted", logo: "devoted", h: "h-7" },
  { name: "CareCredit", logo: "carecredit", h: "h-6" },
  { name: "HSA & FSA" },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Numbers />
      <Services />

      <FirstVisit />

      <section className="container-x py-20 lg:py-28">
        <div className="hairline grid gap-10 pt-10 lg:grid-cols-12 lg:pt-14">
          <div className="lg:col-span-5">
            <h2 data-split className="display text-[2rem] lg:text-[2.75rem]">
              Good to know. <em className="block">Questions, answered.</em>
            </h2>
            <a
              data-reveal
              href={`tel:${site.phones.newPatients.tel}`}
              className="mt-8 inline-flex items-center gap-2 text-[15px] text-ink-soft hover:text-red"
            >
              <Phone className="size-4" /> Still unsure? Call {site.phones.newPatients.label}
            </a>
          </div>
          <div className="lg:col-span-7">
            <FaqList faqs={homeFaqs} />
          </div>
        </div>
        <JsonLd data={faqSchema(homeFaqs)} />
      </section>
    </>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function W({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className="-mx-[0.08em] -mt-[0.1em] -mb-[0.14em] inline-block overflow-hidden px-[0.08em] pt-[0.1em] pb-[0.14em] align-bottom">
      <span data-w className={`inline-block ${className ?? ""}`}>
        {children}
      </span>
    </span>
  );
}

function Hero() {
  return (
    <section className="relative flex flex-col overflow-x-clip bg-gradient-to-b from-white to-bone-2 pt-[calc(var(--header-h)+3.5rem)] pb-10 lg:min-h-[100svh] lg:max-h-[1000px] lg:pt-[calc(var(--header-h)+2rem)] lg:pb-12">
      <HeroSearch
        heading={
          <>
            <h1
              data-hero
              aria-label="Chiropractor and physical medicine clinics in Phoenix, AZ. Where does it hurt?"
              className="display text-[3.1rem] leading-[1.04] tracking-[-0.035em] sm:text-7xl lg:text-[5.5rem]"
            >
              <span className="sr-only">Chiropractor and physical medicine clinics in Phoenix, AZ. </span>
              <span aria-hidden>
                <W>Where</W> <W>does</W> <W>it</W> <br className="hidden lg:inline" />
                <W className="text-red">hurt?</W>
              </span>
            </h1>
            <p data-reveal data-delay="0.3" className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-ink-soft lg:text-[19px]">
              Tell us, and we’ll match you with a chiropractor and medical provider at the clinic nearest you.
            </p>
          </>
        }
      />

      <InsurerMarquee />
    </section>
  );
}

function InsurerMarquee() {
  return (
    <div data-reveal data-delay="0.5" className="mt-16 lg:mt-auto lg:pt-10">
      <p className="text-center text-[13px] text-muted">Most insurance accepted</p>
      <div className="mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex w-max hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {insurers.map((insurer) => (
                <li key={insurer.name} className="flex h-10 w-40 shrink-0 items-center justify-center px-5">
                  {insurer.logo ? (
                    <span className={clsx("relative w-full", insurer.h)}>
                      <Image
                        src={withBasePath(`/insurers/${insurer.logo}.svg`)}
                        alt={copy === 0 ? insurer.name : ""}
                        fill
                        unoptimized
                        className="object-contain opacity-55 grayscale"
                      />
                    </span>
                  ) : (
                    <span className="whitespace-nowrap text-[17px] font-semibold tracking-[-0.02em] text-ink/40">{insurer.name}</span>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

function Numbers() {
  const stats = [
    { n: 9, suf: "", label: "Clinics across the Valley" },
    { n: 30, suf: "+", label: "Years of integrated care" },
    { n: 30, suf: "+", label: "Chiropractors & PAs" },
    { n: 1, suf: "", label: "Practitioner who knows your name" },
  ];
  return (
    <section className="container-x pb-20 lg:pb-28">
      <div className="hairline grid gap-10 pt-10 lg:grid-cols-12 lg:pt-14">
        <h2 data-split className="display text-[1.9rem] lg:col-span-5 lg:text-[2.6rem]">
          Integrated care since {site.foundingYear}. <em className="block">Off medication, away from surgery.</em>
        </h2>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:col-span-6 lg:col-start-7">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-5 lg:p-7">
              <dd className="text-4xl font-medium tracking-[-0.04em] lg:text-5xl">
                <span data-count={s.n}>{s.n}</span>
                <span className="text-red">{s.suf}</span>
              </dd>
              <dt className="mt-2 text-[13px] text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ───────────────────────── Services ───────────────────────── */

function Services() {
  return (
    <section className="pb-20 lg:pb-28">
      <Carousel
        label="Treatments"
        header={
          <h2 data-split className="display text-[1.9rem] lg:text-[2.6rem]">
            Everything you need to heal. <em className="block">From first adjustment to final rep.</em>
          </h2>
        }
      >
        {services.map((s, i) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="group -ml-px flex h-[380px] w-[78vw] max-w-[320px] shrink-0 snap-start flex-col border border-line bg-white p-6 transition-colors first:ml-0 first:rounded-l-2xl last:rounded-r-2xl hover:bg-bone-2 sm:h-[420px] sm:w-[300px]"
          >
            <span className="flex items-start justify-between gap-4">
              <span className="text-lg font-medium tracking-[-0.02em]">{s.name}</span>
              <span className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <span className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-muted">{s.summary}</span>
            <LineArt
              motif={serviceMotif[s.slug] ?? "orbit"}
              className="my-auto h-40 w-full transition-transform duration-700 sm:h-44 ease-[var(--ease-out-expo)] group-hover:scale-105"
            />
            <span className="inline-flex items-center gap-1 text-[14px] text-ink-soft group-hover:text-red">
              Learn more <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </Carousel>
    </section>
  );
}

/* ───────────────────────── Chapters ───────────────────────── */

function FirstVisit() {
  return (
    <section className="container-x py-14 lg:py-24">
      <div className="hairline grid gap-10 pt-8 lg:grid-cols-12 lg:gap-16 lg:pt-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+4rem)]">
            <h2 data-split className="display text-[2rem] lg:text-[3.25rem]">
              No guesswork. <em className="block">Just answers, and a plan you understand.</em>
            </h2>
            <p data-reveal className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-soft">
              Here’s exactly what happens at your first visit, in order.
            </p>
            <Link
              data-reveal
              href="/book"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-red px-5 text-[15px] font-medium text-white transition-colors hover:bg-red-deep"
            >
              Book your first visit <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <FirstVisitSteps />
        </div>
      </div>
    </section>
  );
}

