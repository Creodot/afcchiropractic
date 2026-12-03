import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, CtaBand } from "@/components/blocks";
import { ClinicMap } from "@/components/ClinicMap";
import { LocationsExplorer } from "@/components/LocationsExplorer";

export const metadata: Metadata = {
  title: "Chiropractor Near Me — 9 Phoenix-Area Clinic Locations",
  description:
    "Find an AFC Physical Medicine & Chiropractic clinic near you: Gilbert, Mesa, East Mesa, Phoenix, Desert Ridge, Peoria, Surprise, Tempe–Chandler and San Tan Valley.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Locations", href: "/locations" }]} />
      <section className="container-x pt-[calc(var(--header-h)+2.5rem)] pb-14 lg:pt-[calc(var(--header-h)+4rem)] lg:pb-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1 data-split="load" className="display text-[2.4rem] sm:text-5xl lg:text-[4rem]">
            Nine clinics. <em>One around the corner.</em>
          </h1>
          <a href="#all-clinics" className="inline-flex shrink-0 items-center gap-1 text-[14px] font-medium text-ink hover:text-red">
            Browse every clinic <ArrowRight className="size-3.5" />
          </a>
        </div>
        <div data-reveal className="mt-8 lg:mt-10">
          <ClinicMap />
        </div>
      </section>
      <section id="all-clinics" className="container-x scroll-mt-28 pb-16">
        <LocationsExplorer />
      </section>
      <CtaBand />
    </>
  );
}
