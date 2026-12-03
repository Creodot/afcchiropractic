import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, CtaBand } from "@/components/blocks";
import { Button, SectionHeading } from "@/components/ui";
import { locations } from "@/lib/locations";
import { supervisingPhysicians, teamAt } from "@/lib/team";

export const metadata: Metadata = {
  title: "Our Chiropractors & Physician Assistants",
  description:
    "Meet AFC's chiropractors, physician assistants and supervising physicians across nine Phoenix-area clinics.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Our Team", href: "/team" }]}
        eyebrow="Our team"
        title={
          <>
            Faces you’ll <em>see every visit.</em>
          </>
        }
        intro="We don’t do rotating providers. Your practitioner knows your name, your history, and your goals — and stays with you from first visit to last."
      >
        <Button href="/book">Book with our team</Button>
      </PageHero>

      <nav aria-label="Jump to clinic" className="container-x no-scrollbar sticky top-[var(--header-h)] z-20 -mt-4 mb-6 flex gap-2 overflow-x-auto bg-bone/90 py-3 backdrop-blur">
        {locations.map((l) => (
          <a key={l.slug} href={`#team-${l.slug}`} className="shrink-0 rounded-full border border-ink/15 px-4 py-2 text-sm hover:border-ink">
            {l.name}
          </a>
        ))}
      </nav>

      <div className="container-x space-y-20 pb-20 lg:space-y-28">
        {locations.map((l) => (
          <section key={l.slug} id={`team-${l.slug}`} className="scroll-mt-40">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-5">
              <h2 data-reveal className="text-3xl font-medium tracking-[-0.03em] lg:text-5xl">
                {l.name}
              </h2>
              <Link href={`/locations/${l.slug}`} className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                Clinic details →
              </Link>
            </div>
            <div data-reveal-stagger className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
              {teamAt(l.slug).map((m) => (
                <figure key={m.name} className="group">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
                    <Image
                      src={m.image}
                      alt={`${m.name}, ${m.credentials} — ${m.role} at AFC ${l.name}`}
                      fill
                      sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw"
                      className="object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                    />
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
        ))}
      </div>

      <section className="bg-bone-2 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Medical oversight" title={<>Supervising <em>physicians</em></>} />
          <div data-reveal-stagger className="mt-12 grid gap-4 sm:grid-cols-3">
            {supervisingPhysicians.map((m) => (
              <figure key={m.name} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                  <Image src={m.image} alt={`${m.name}, ${m.credentials}`} fill sizes="80px" className="object-cover object-top" />
                </span>
                <figcaption>
                  <span className="block text-lg font-medium">
                    {m.name}, {m.credentials}
                  </span>
                  <span className="text-sm text-muted">{m.specialty}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
