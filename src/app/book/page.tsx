import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, Phone, ShieldCheck, Stethoscope } from "lucide-react";
import { Breadcrumbs } from "@/components/blocks";
import { BookingForm } from "@/components/BookingForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request a new patient appointment at any of AFC's 9 Phoenix-area chiropractic and physical medicine clinics. We'll call to confirm and verify your insurance.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <section className="container-x pt-[calc(var(--header-h)+2rem)] pb-20 lg:pt-[calc(var(--header-h)+3.5rem)] lg:pb-28">
      <Breadcrumbs items={[{ name: "Book an appointment", href: "/book" }]} />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-5">New patients</p>
          <h1 data-split="load" className="display text-balance text-[2.75rem] sm:text-6xl lg:text-7xl">
            Book your <em>first visit.</em>
          </h1>
          <p data-reveal className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Takes about a minute. We’ll call to confirm your time and verify your insurance before you come in.
          </p>
          <ul data-reveal-stagger className="mt-8 space-y-4">
            {[
              { i: Stethoscope, t: "Exam + medical consultation", b: "Chiropractor and medical provider, same visit." },
              { i: ShieldCheck, t: "Benefits verified upfront", b: "A clear breakdown of coverage — no surprises." },
              { i: CalendarCheck, t: "One practitioner, every visit", b: "Continuity from day one." },
            ].map(({ i: Icon, t, b }) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-bone-2 text-red">
                  <Icon className="size-[18px]" />
                </span>
                <span>
                  <span className="block font-medium">{t}</span>
                  <span className="text-sm text-muted">{b}</span>
                </span>
              </li>
            ))}
          </ul>
          <div data-reveal className="relative mt-10 hidden aspect-[16/10] overflow-hidden rounded-[var(--radius-xl2)] lg:block">
            <Image src="/photos/front-desk.jpg" alt="AFC front desk" fill sizes="40vw" className="object-cover" />
          </div>
          <p data-reveal className="mt-8 text-sm text-muted">
            Prefer to talk?{" "}
            <a href={`tel:${site.phones.newPatients.tel}`} className="inline-flex items-center gap-1 font-medium text-ink hover:text-red">
              <Phone className="size-3.5" /> {site.phones.newPatients.label}
            </a>{" "}
            · Existing patients{" "}
            <a href={`tel:${site.phones.existingPatients.tel}`} className="font-medium text-ink hover:text-red">
              {site.phones.existingPatients.label}
            </a>
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[var(--radius-xl2)] border border-ink/10 bg-white/50 p-5 sm:p-8 lg:p-10">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
