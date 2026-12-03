import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, FaqList, faqSchema } from "@/components/blocks";
import { Button, JsonLd, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";

const description =
  "AFC Physical Medicine & Chiropractic Centers: Arizona chiropractors and medical providers blending conventional and holistic care at 9 Valley clinics since 1990.";

export const metadata: Metadata = pageMetadata({
  title: "About AFC: Arizona Chiropractors Since 1990",
  description,
  path: "/about",
});

const faqs = [
  {
    q: "What makes chiropractic care different from traditional medicine?",
    a: "Chiropractic care emphasizes natural healing without drugs or surgery. Instead of masking pain with medication, chiropractors address the underlying issues that cause discomfort, allowing for long-term improvements and healthier movement patterns.",
  },
  {
    q: "How do I know if chiropractic care is right for me?",
    a: "If you experience back pain, neck pain, headaches, or reduced mobility, chiropractic care may be a strong option. Many people also choose it as preventive care to maintain mobility and overall wellness.",
  },
  {
    q: "Can chiropractic treatments help with injuries?",
    a: "Yes. Chiropractic care is often recommended for injuries from auto accidents, sports, or repetitive stress, helping reduce inflammation, restore alignment, and support recovery.",
  },
  {
    q: "What does AFC stand for?",
    a: "Accident Family Care — though we like to think it stands for Awesome Family Care, because you don’t need an accident-related injury to benefit from our approach.",
  },
];

const values = [
  { t: "Same practitioner, every visit", b: "No rotating network of providers. Your practitioner knows your name and your history." },
  { t: "The best of both worlds", b: "Conventional medicine and holistic therapies, working together in one plan." },
  { t: "Root cause, not just relief", b: "Our mission: help people get off medication, avoid surgery, and function normally again." },
  { t: "Family feel, real support", b: "The look and feel of a family business, with the resources of a larger organization." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        eyebrow={`Since ${site.foundingYear}`}
        title={
          <>
            Medical & holistic care. <em>Naturally.</em>
          </>
        }
        intro="Our mission is to help as many people as possible get off medication, avoid surgery, and restore their health — so they don’t just feel better, they function normally too."
        image="/photos/front-desk.jpg"
        imageAlt="AFC front desk team welcoming patients"
      >
        <Button href="/book">Book an appointment</Button>
      </PageHero>

      <section className="container-x py-16 lg:py-28">
        <p data-scrub-words className="max-w-[26ch] text-[2rem] font-medium leading-[1.12] tracking-[-0.03em] sm:text-5xl lg:text-[4rem]">
          Unlike corporate healthcare, AFC brings the feel of a family-owned practice — with your practitioner, not a
          stranger, at every visit. It’s that simple.
        </p>
      </section>

      <section className="bg-bone-2 py-20 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Where it all began" title={<>It started <em>on a bus.</em></>} />
            <div data-clip className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[var(--radius-xl2)]">
              <Image src="/photos/clinic-floor.jpg" alt="AFC clinic treatment floor" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div data-reveal className="prose-afc space-y-0 text-lg leading-relaxed text-ink-soft lg:col-span-6 lg:col-start-7 lg:pt-24 lg:text-xl">
            <p>
              Dr. Kevin Wall and Dr. Josh Bock met while traveling to a training seminar in San Francisco. At the time,
              both were running separate Arizona practices that were bursting at the seams. Talking for hours, they
              realized they shared the same values on structured management, continued education, and patient care.
            </p>
            <p>
              Both wanted to help more people — and to help other providers launch successful practices in a competitive
              market, all while keeping care patient-centric. That shared goal became AFC Physical Medicine &amp;
              Chiropractic Centers.
            </p>
            <p>
              They opened practices across the Valley, from Mesa and San Tan Valley to Gilbert, Desert Ridge and Peoria.
              Today AFC has nine locations — and Dr. Wall and Dr. Bock still take pride in its mom-and-pop, community feel.
            </p>
            <p className="text-ink">We’ve been here for over 30 years, and we’ll be here for the next 30.</p>
          </div>
        </div>
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="What we believe" title={<>How we <em>do things.</em></>} />
        <div data-reveal-stagger className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-xl2)] bg-ink/10 sm:grid-cols-2">
          {values.map((v, i) => (
            <div key={v.t} className="bg-bone p-6 lg:p-10">
              <span className="font-mono text-xs text-red">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em] lg:text-3xl">{v.t}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-ink-soft">{v.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-12 pb-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="FAQ" title={<>Questions about <em>AFC</em></>} />
        </div>
        <div className="lg:col-span-7">
          <FaqList faqs={faqs} />
        </div>
        <JsonLd
          data={[
            faqSchema(faqs),
            webPageSchema({ path: "/about", name: "About AFC Physical Medicine & Chiropractic Centers", description, type: "AboutPage" }),
          ]}
        />
      </section>
    </>
  );
}
