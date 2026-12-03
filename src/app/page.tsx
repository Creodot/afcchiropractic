import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Phone } from "lucide-react";
import { JsonLd } from "@/components/ui";
import { FaqList, faqSchema, NearbyClinics, SectionLine } from "@/components/blocks";
import { PainExplorer } from "@/components/PainExplorer";
import { Carousel } from "@/components/Carousel";
import { HeroSearch } from "@/components/HeroSearch";
import { LineArt, serviceMotif } from "@/components/LineArt";
import { services } from "@/lib/services";
import { team } from "@/lib/team";
import { firstVisit, homeFaqs, site } from "@/lib/site";
import { locations } from "@/lib/locations";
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
      <Accepted />
      <Numbers />
      <Services />

      <section id="where-does-it-hurt" className="container-x py-14 lg:py-24">
        <div className="hairline pt-8 lg:pt-12">
          <PainExplorer />
        </div>
      </section>

      <FirstVisit />

      <Chapter
        n={3}
        label="One team"
        title="Three disciplines."
        sub="One plan that talks to itself."
        body="Your providers review your case together, so treatment works as a whole, not three appointments that never talk to each other."
        link={{ href: "/team", label: "Meet the team" }}
      >
        <TeamStage />
      </Chapter>

      <NearbyClinics link={{ href: "/locations", label: "All locations" }} />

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
    <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
      <span data-w className={`inline-block ${className ?? ""}`}>
        {children}
      </span>
    </span>
  );
}

function Hero() {
  const faces = team.filter((_, i) => i % 4 === 0).slice(0, 4);
  return (
    <section className="relative flex flex-col bg-gradient-to-b from-white to-bone-2 pt-[calc(var(--header-h)+3.5rem)] pb-10 lg:min-h-[100svh] lg:max-h-[1000px] lg:pt-[calc(var(--header-h)+4.5rem)] lg:pb-12">
      <div className="container-x flex flex-1 flex-col items-center text-center">
        <h1
          data-hero
          aria-label="Where does it hurt?"
          className="display text-[3.1rem] leading-[1] tracking-[-0.05em] sm:text-7xl lg:text-[5.75rem]"
        >
          <span aria-hidden>
            <W>Where</W> <W>does</W> <W>it</W> <W className="text-red">hurt?</W>
          </span>
        </h1>
        <p data-reveal data-delay="0.3" className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-ink-soft lg:text-[19px]">
          Tell us, and we’ll match you with a chiropractor and medical provider at the clinic nearest you.
        </p>
        <div data-reveal data-delay="0.4" className="mt-9 flex w-full justify-center">
          <HeroSearch />
        </div>
      </div>

      <div
        data-reveal
        data-delay="0.55"
        className="container-x mt-14 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between lg:mt-10"
      >
        <div className="flex items-center gap-3.5">
          <div className="flex">
            {faces.map((m, i) => (
              <span key={m.name} className={clsx("relative size-11 overflow-hidden rounded-full border-[3px] border-white bg-bone-2", i > 0 && "-ml-3")}>
                <Image src={m.image} alt="" fill sizes="44px" className="object-cover object-top" />
              </span>
            ))}
          </div>
          <p className="text-left text-[14px] leading-snug text-ink-soft">
            Chiropractors + medical providers
            <br />
            under one roof since {site.foundingYear}
          </p>
        </div>
        <dl className="flex gap-8 text-left text-[14px] text-ink-soft lg:gap-10">
          {[
            [String(locations.length), "clinics"],
            ["35+", "years in the Valley"],
            ["1", "practitioner who knows you"],
          ].map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt>{label}</dt>
              <dd className="text-[2rem] font-medium leading-tight tracking-[-0.04em] text-ink">{n}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Accepted() {
  return (
    <section className="container-x py-14 text-center lg:hidden">
      <p data-reveal className="text-[13px] text-muted">
        Accepted at every AFC clinic
      </p>
      <ul data-reveal-stagger className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-3 lg:gap-x-12">
        {insurers.map((insurer) => (
          <li key={insurer.name} className="flex h-10 w-32 items-center justify-center lg:w-36">
            {insurer.logo ? (
              <span className={clsx("relative w-full", insurer.h)}>
                <Image src={withBasePath(`/insurers/${insurer.logo}.svg`)} alt={insurer.name} fill unoptimized className="object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0" />
              </span>
            ) : (
              <span className="text-lg font-semibold tracking-[-0.02em] text-ink/40">{insurer.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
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
              className="my-auto h-32 w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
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

function Chapter({
  n,
  label,
  title,
  sub,
  body,
  link,
  children,
}: {
  n: number;
  label: string;
  title: string;
  sub: string;
  body: string;
  link: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section className="container-x py-14 lg:py-24">
      <div className="hairline grid gap-6 pt-8 lg:grid-cols-12 lg:pt-12">
        <p data-reveal className="flex items-baseline gap-3 text-xl tracking-[-0.02em] lg:col-span-6 lg:text-2xl">
          <span className="font-mono text-sm text-faint">{String(n).padStart(2, "0")}</span>
          {label}
        </p>
        <div className="lg:col-span-6">
          <h2 data-split className="display text-[1.9rem] lg:text-[2.6rem]">
            {title} <em className="block">{sub}</em>
          </h2>
          <p data-reveal className="mt-5 max-w-lg text-[17px] leading-relaxed text-ink-soft">
            {body}
          </p>
          <Link
            data-reveal
            href={link.href}
            className="mt-6 inline-flex items-center gap-1 text-[14px] font-medium text-ink hover:text-red"
          >
            {link.label} <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
      <div data-reveal className="stage mt-10 lg:mt-14">
        {children}
      </div>
    </section>
  );
}

function FirstVisit() {
  return (
    <section data-hscroll className="overflow-hidden py-14 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0 lg:pt-[var(--header-h)]">
      <div className="container-x">
        <SectionLine
          title="No guesswork."
          sub="Just answers, and a plan you understand."
          link={{ href: "/book", label: "Book your first visit" }}
        />
      </div>
      <div className="mt-8 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:mt-12 lg:overflow-visible">
        <div
          data-hscroll-track
          className="w-max px-5 md:px-8 lg:px-[max(2rem,calc((100vw-1440px)/2+2rem))] xl:px-[max(3rem,calc((100vw-1440px)/2+3rem))]"
        >
          <ol className="relative flex gap-5 lg:gap-7">
            <span aria-hidden className="absolute top-[7px] right-0 left-[7px] h-0.5 bg-line" />
            <span aria-hidden data-hscroll-fill className="absolute top-[7px] right-0 left-[7px] hidden h-0.5 origin-left bg-red lg:block" />
            {firstVisit.map((step, i) => (
              <li key={step.title} className="relative w-[78vw] max-w-[340px] shrink-0 snap-start lg:w-[380px] lg:max-w-none">
                <span
                  aria-hidden
                  className={clsx("block size-4 rounded-full border-2", i === 0 ? "border-red bg-red" : "border-ink/20 bg-white")}
                />
                <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-[20px] bg-sand">
                  <Image src={step.image} alt="" fill sizes="(min-width:1024px) 380px, 78vw" className="object-cover" />
                </div>
                <p className="mt-5 font-mono text-[12px] text-red">STEP {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1.5 text-[1.375rem] font-medium tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function TeamStage() {
  const chiros = team.filter((m) => m.role === "Chiropractor").slice(0, 4);
  const pas = team.filter((m) => m.role === "Physician Assistant").slice(0, 4);
  const cols = [
    {
      motif: "spine" as const,
      title: "Chiropractors",
      body: "Doctors of Chiropractic who examine, adjust and track how your spine and joints are really moving.",
      faces: chiros,
    },
    {
      motif: "cross" as const,
      title: "Medical providers",
      body: "Physician assistants, supervised by MDs and DOs, for medical evaluation, trigger point injections and allergy testing.",
      faces: pas,
    },
    {
      motif: "orbit" as const,
      title: "Rehab & wellness",
      body: "Rehab techs and massage therapists who rebuild strength and mobility so results actually last.",
      photos: ["/photos/rehab-bike.jpg", "/photos/rehab-stretch.jpg", "/photos/rehab-exercise.jpg"],
    },
  ];
  return (
    <div className="grid divide-y divide-line bg-white/60 md:grid-cols-3 md:divide-x md:divide-y-0">
      {cols.map((c) => (
        <div key={c.title} className="flex flex-col p-6 lg:p-10">
          <LineArt motif={c.motif} className="h-28 w-full lg:h-36" />
          <h3 className="mt-6 text-xl font-medium tracking-[-0.02em] lg:text-2xl">{c.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.body}</p>
          <div className="mt-6 flex -space-x-2.5 pt-2">
            {c.faces?.map((m) => (
              <span key={m.name} className="relative size-10 overflow-hidden rounded-full border-2 border-white bg-sand">
                <Image src={m.image} alt={`${m.name}, ${m.credentials}`} fill sizes="40px" className="object-cover object-top" />
              </span>
            ))}
            {c.photos?.map((src) => (
              <span key={src} className="relative size-10 overflow-hidden rounded-full border-2 border-white bg-sand">
                <Image src={src} alt="" fill sizes="40px" className="object-cover" />
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
