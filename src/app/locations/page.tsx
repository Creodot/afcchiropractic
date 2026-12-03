import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/blocks";
import { ClinicMap } from "@/components/ClinicMap";
import { LocationsExplorer } from "@/components/LocationsExplorer";
import { JsonLd } from "@/components/ui";
import { locations } from "@/lib/locations";
import { pageMetadata } from "@/lib/seo";
import { clinicSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Chiropractor Near Me: 9 Arizona Clinic Locations",
  description:
    "Find an AFC chiropractor near you in Gilbert, Mesa, Tempe, Chandler, Phoenix, Desert Ridge, Peoria, Surprise or San Tan Valley, AZ. Hours and directions.",
  path: "/locations",
});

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
        <h2 className="sr-only">Map of AFC chiropractic clinics in the Phoenix area</h2>
        <div data-reveal className="mt-8 lg:mt-10">
          <ClinicMap />
        </div>
      </section>
      <section id="all-clinics" className="container-x scroll-mt-28 pb-16">
        <h2 className="sr-only">All AFC clinic locations</h2>
        <LocationsExplorer />
      </section>
      <JsonLd data={locations.map((l) => clinicSchema(l, { full: false }))} />
    </>
  );
}
