import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/blocks";
import { LocationsExplorer } from "@/components/LocationsExplorer";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Chiropractor Near Me — 9 Phoenix-Area Clinic Locations",
  description:
    "Find an AFC Physical Medicine & Chiropractic clinic near you: Gilbert, Mesa, East Mesa, Phoenix, Desert Ridge, Peoria, Surprise, Tempe–Chandler and San Tan Valley.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Locations", href: "/locations" }]}
        eyebrow="Find a clinic"
        title={
          <>
            Nine clinics. <em>One standard of care.</em>
          </>
        }
        intro="Reserved patient parking at most locations, same-practitioner scheduling at all of them. Pick the clinic closest to you."
      >
        <Button href="/book">Book an appointment</Button>
      </PageHero>
      <section className="container-x pb-16">
        <LocationsExplorer />
      </section>
      <CtaBand />
    </>
  );
}
