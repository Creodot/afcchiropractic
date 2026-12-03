import type { Metadata } from "next";
import { PageHero, CtaBand, NearbyClinics } from "@/components/blocks";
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
      <NearbyClinics title="Find yours." sub="Tap a pin, or let us locate you." link={{ href: "#all-clinics", label: "Browse every clinic" }} />
      <section id="all-clinics" className="container-x scroll-mt-28 pb-16">
        <LocationsExplorer />
      </section>
      <CtaBand />
    </>
  );
}
