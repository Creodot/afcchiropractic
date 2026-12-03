import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Check, Phone, ShieldCheck } from "lucide-react";
import { Button, JsonLd } from "@/components/ui";
import { FaqList, faqSchema } from "@/components/blocks";
import { PainExplorer } from "@/components/PainExplorer";
import { ClinicMap } from "@/components/ClinicMap";
import { Carousel } from "@/components/Carousel";
import { HeroWall } from "@/components/HeroWall";
import { Contours } from "@/components/Contours";
import { LineArt, serviceMotif } from "@/components/LineArt";
import { services } from "@/lib/services";
import { team } from "@/lib/team";
import { firstVisit, homeFaqs, site } from "@/lib/site";
import { locations } from "@/lib/locations";
import { withBasePath } from "@/lib/base-path";

const insurers = [
  { name: "Aetna", logo: "aetna", h: "h-7", hero: "h-[17px] w-[68px]" },
  { name: "Blue Cross Blue Shield", logo: "bcbs", h: "h-9", hero: "h-[21px] w-[100px]" },
  { name: "Cigna", logo: "cigna", h: "h-10", hero: "h-[26px] w-[50px]" },
  { name: "UnitedHealthcare", logo: "unitedhealthcare", h: "h-9", hero: "h-[21px] w-[67px]" },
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

      <Chapter
        n={2}
        label="Your first visit"
        title="No guesswork."
        sub="Just answers, and a plan you understand."
        body="Your first appointment is about understanding what’s going on. Exam, medical consult and X-rays if you need them, all in one place, usually in one visit."
        link={{ href: "/book", label: "Book your first visit" }}
      >
        <FirstVisitStage />
      </Chapter>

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

      <Chapter
        n={4}
        label="Coverage"
        title="Most major insurance."
        sub="Verified before you commit."
        body="We check your benefits up front and walk you through what’s covered, before treatment starts. HSA, FSA and CareCredit are welcome too."
        link={{ href: "/insurance", label: "Insurance details" }}
      >
        <CoverageStage />
      </Chapter>

      <Chapter
        n={5}
        label="Nearby"
        title="Nine clinics."
        sub="One around the corner."
        body="From Surprise to San Tan Valley, there’s an AFC clinic close to home, work or school, each with the same integrated team."
        link={{ href: "/locations", label: "All locations" }}
      >
        <ClinicMap />
      </Chapter>

      <Story />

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
  return (
    <section className="container-x pt-[calc(var(--header-h)+3rem)] pb-16 lg:grid lg:h-[100svh] lg:max-h-[1000px] lg:min-h-[720px] lg:max-w-none lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)] lg:gap-x-14 lg:pt-[var(--header-h)] lg:pr-0 lg:pb-0 lg:pl-[max(2rem,calc((100vw-1440px)/2+2rem))] xl:grid-cols-[minmax(0,36rem)_minmax(0,1fr)] xl:gap-x-20 xl:pl-[max(3rem,calc((100vw-1440px)/2+3rem))]">
      <div className="lg:flex lg:flex-col lg:justify-center lg:pb-14">
        <h1
          data-hero
          aria-label="All-in-one care to end your chronic pain."
          className="display text-[2.6rem] leading-[1.05] sm:text-5xl lg:text-[4.25rem] lg:leading-[0.98] lg:tracking-[-0.045em]"
        >
          <span aria-hidden>
            <span className="block">
              <W>All-in-one</W> <W>care</W>
            </span>
            <span className="block text-faint">
              <W>to</W> <W>end</W> <W>your</W> <W>chronic</W> <W>pain.</W>
            </span>
          </span>
        </h1>
        <p data-reveal data-delay="0.35" className="mt-7 hidden max-w-md text-lg leading-relaxed text-ink-soft lg:block">
          Chiropractors and medical providers under one roof. The same practitioner every visit, and one plan built around you.
        </p>
        <div data-reveal data-delay="0.45" className="mt-10 flex items-center gap-2.5 lg:mt-9">
          <Button href="/book" size="lg">
            Book an appointment
          </Button>
          <Button href={`tel:${site.phones.newPatients.tel}`} size="lg" variant="outline" icon={false} className="hidden lg:inline-flex">
            <Phone className="mr-2 size-4" /> {site.phones.newPatients.label}
          </Button>
        </div>
        <div data-reveal data-delay="0.55" className="mt-12 hidden flex-col gap-3.5 lg:flex">
          <p className="text-[13px] text-muted">Most insurance accepted</p>
          <div className="flex items-center gap-6">
            {heroInsurers.map((i) => (
              <span key={i.name} className={clsx("relative shrink-0 opacity-50 grayscale", i.hero)}>
                <Image src={withBasePath(`/insurers/${i.logo}.svg`)} alt={i.name} fill unoptimized className="object-contain" />
              </span>
            ))}
            <Link href="/insurance" className="shrink-0 rounded-full border border-line px-3 py-1 text-[13px] text-muted hover:border-ink hover:text-ink">
              +{insurers.length - heroInsurers.length} more
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-14 grid gap-12 lg:hidden">
        <div data-reveal data-delay="0.55" className="min-w-0">
          <TeamCarousel />
        </div>
        <div data-reveal>
          <p className="text-[1.6rem] leading-[1.25] tracking-[-0.02em]">
            Chiropractors and medical providers under one roof.{" "}
            <span className="text-faint">
              The same practitioner every visit, at {locations.length} clinics across the Valley since {site.foundingYear}.
            </span>
          </p>
          <p className="mt-10 text-[14px] text-muted">Treatments</p>
          <ul className="mt-3 space-y-1.5 text-[15px]">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-red">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/team" className="mt-8 inline-flex items-center gap-1 text-[15px] text-red hover:text-red-deep">
            Meet all 30+ providers <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
      <HeroWall className="hidden lg:grid" />
    </section>
  );
}

const heroInsurers = insurers.filter((i) => i.hero);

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

function FirstVisitStage() {
  return (
    <div className="grid gap-4 p-3 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-12">
      <Contours className="absolute inset-0 -z-10 size-full text-ink/[0.06]" lines={24} />
      <ol data-progress-root className="ui-card relative p-5 sm:p-8 lg:col-span-7">
        <span aria-hidden className="absolute bottom-10 left-[2.15rem] top-10 w-px bg-ink/10 sm:left-[2.9rem]" />
        <span
          aria-hidden
          data-progress
          className="absolute bottom-10 left-[2.15rem] top-10 w-px origin-top bg-red sm:left-[2.9rem]"
        />
        {firstVisit.map((step, i) => (
          <li key={step.title} data-reveal className="relative flex gap-4 py-3.5 sm:gap-5">
            <span className="relative z-10 grid size-7 shrink-0 place-items-center rounded-full border border-ink/12 bg-white font-mono text-[11px]">
              {i + 1}
            </span>
            <span>
              <span className="block text-[17px] font-medium tracking-[-0.01em] lg:text-lg">{step.title}</span>
              <span className="mt-1 block text-[14px] leading-relaxed text-muted lg:text-[15px]">{step.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="grid gap-4 lg:col-span-5 lg:gap-6">
        <figure className="ui-card overflow-hidden p-2">
          <div data-clip className="relative aspect-[4/3] overflow-hidden rounded-[0.9rem] bg-sand">
            <Image src="/photos/consult.jpg" alt="AFC provider consulting with a patient" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
          </div>
          <figcaption className="flex items-center justify-between px-3 py-3 text-[13px]">
            <span className="font-medium">Report of findings</span>
            <span className="text-muted">Plain language, no jargon</span>
          </figcaption>
        </figure>
        <div className="grid grid-cols-2 gap-4 lg:gap-6">
          <div className="ui-card p-4">
            <span className="text-[12px] text-muted">Imaging</span>
            <span className="mt-1 block text-[15px] font-medium">In-house X-rays</span>
            <span className="mt-1 block text-[12px] text-muted">No second trip across town</span>
          </div>
          <div className="ui-card p-4">
            <span className="text-[12px] text-muted">Referral</span>
            <span className="mt-1 block text-[15px] font-medium">Not needed</span>
            <span className="mt-1 block text-[12px] text-muted">In most cases</span>
          </div>
        </div>
      </div>
    </div>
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

function CoverageStage() {
  const rows = [
    { k: "Eligibility", v: "Checked before your visit" },
    { k: "Chiropractic & rehab benefits", v: "Reviewed with you" },
    { k: "Deductible & copay", v: "Explained up front" },
    { k: "HSA / FSA / CareCredit", v: "Accepted" },
  ];
  return (
    <div className="grid items-center gap-6 p-3 sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-14">
      <Contours className="absolute inset-0 -z-10 size-full text-ink/[0.06]" lines={24} />
      <div className="ui-card p-5 sm:p-7 lg:col-span-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[15px] font-medium">
            <ShieldCheck className="size-4 text-red" /> Benefits check
          </span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[12px] font-medium text-emerald-700">Verified</span>
        </div>
        <dl className="mt-5 divide-y divide-line border-y border-line text-[14px]">
          {rows.map((r) => (
            <div key={r.k} className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <dt className="text-ink-soft">{r.k}</dt>
              <dd className="flex items-center gap-1.5 font-medium">
                <Check className="size-3.5 text-red" /> {r.v}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[12px] text-muted">
          Illustration of our process. Coverage depends on your plan. We’ll confirm yours by phone.
        </p>
      </div>
      <ul data-reveal-stagger className="flex flex-wrap gap-2 lg:col-span-6">
        {insurers.map(({ name }) => (
          <li key={name} className="rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────────────────── Story & team ───────────────────────── */

function Story() {
  return (
    <section className="container-x py-14 lg:py-24">
      <div className="hairline grid gap-10 pt-10 lg:grid-cols-12 lg:pt-14">
        <div className="lg:col-span-6">
          <p data-reveal className="text-[13px] text-muted">
            Our story
          </p>
          <h2 data-split className="display mt-3 text-[1.9rem] lg:text-[2.6rem]">
            It started on a bus. <em className="block">Family-feel care, backed by a team.</em>
          </h2>
          <div data-reveal className="prose-afc mt-6 max-w-lg text-[17px] leading-relaxed text-ink-soft">
            <p>
              Dr. Kevin Wall and Dr. Josh Bock met on a bus to a training seminar in San Francisco. Both ran Arizona
              practices bursting at the seams, and realized they shared the same ideas about patient care.
            </p>
            <p>
              They joined forces, and AFC grew to nine clinics Valley-wide. What hasn’t changed: no rotating network of
              strangers. You’re scheduled with a practitioner you’ll see every time.
            </p>
          </div>
          <div data-reveal className="mt-8">
            <Button href="/about" variant="outline">
              Read our story
            </Button>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="stage p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem]">
              <div data-parallax="0.1" className="absolute -inset-y-[8%] inset-x-0">
                <Image
                  src="/photos/team-candid.jpg"
                  alt="AFC team members at the East Mesa clinic"
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamCarousel() {
  const faces = team.filter((_, i) => i % 3 === 0).slice(0, 8);
  return (
    <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:scroll-px-0 lg:gap-4 lg:px-0">
      {faces.map((m, i) => (
        <figure key={m.name} className="group w-[42vw] shrink-0 snap-start sm:w-[30vw] lg:w-[calc((100%-2rem)/3)]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-bone-2">
            <Image
              src={m.image}
              alt={`${m.name}, ${m.credentials}`}
              fill
              priority={i < 3}
              sizes="(min-width:1024px) 20vw, (min-width:640px) 30vw, 42vw"
              className="object-cover object-top grayscale transition-[filter] duration-700 group-hover:grayscale-0"
            />
          </div>
          <figcaption className="mt-3 text-[13px] lg:text-[14px]">
            <span className="block font-medium">
              {m.name}, {m.credentials}
            </span>
            <span className="text-muted">{locations.find((l) => l.slug === m.location)?.name}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
