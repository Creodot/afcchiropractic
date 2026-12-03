import type { Metadata } from "next";
import { PageHero, CtaBand, FaqList, faqSchema } from "@/components/blocks";
import { Button, JsonLd, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insurance Accepted — Aetna, BCBS, Cigna, UHC, Medicare & More",
  description:
    "AFC accepts most major insurance including Aetna, BCBS, Cigna, UnitedHealthcare, Medicare, AHCCCS, Oscar and TriWest, plus HSA, FSA and CareCredit. Full benefits verification.",
  alternates: { canonical: "/insurance" },
};

const carriers: { name: string; note?: string; plans?: string[] }[] = [
  {
    name: "Aetna",
    note: "Contracted with over a hundred Aetna plans — not all are listed.",
    plans: [
      "Aetna Premier Care Network (APCN)",
      "Aetna Choice POS / HealthFund",
      "Aetna Select",
      "Aetna Medicare Plan (PPO)",
      "Open Choice PPO",
      "Managed Choice POS",
      "Elect Choice EPO",
      "Arizona HMO",
      "Banner Choice POS II",
      "Savings Plus of Arizona",
    ],
  },
  { name: "AHCCCS", note: "Contracted with several AHCCCS plans. Call to check yours." },
  {
    name: "Blue Cross Blue Shield",
    note: "Includes out-of-state plans that use the local AZ PPO network.",
    plans: ["BCBS of Arizona", "BCBS of Illinois", "BCBS of Minnesota", "BCBS of Georgia", "BCBS of California", "Anthem BCBS", "AmeriBen", "Zenith Administrators", "Gilsbar Meritain", "Southwest Service Administrators"],
  },
  {
    name: "Cigna",
    note: "Contracted with other Cigna plans — not all are listed.",
    plans: ["Open Access Plus", "POS Open Access", "Network POS, PPO or EPO", "Cigna Global Health Benefits", "Cigna Choice Fund", "Shared Administration PPO / OAP", "Strategic Alliance OAP", "Open Access HMO (referral required)"],
  },
  { name: "Devoted" },
  { name: "Gold Kidney" },
  {
    name: "Medicare",
    note: "Medicare Advantage plans accepted — we’ll verify your benefits.",
    plans: ["Traditional Medicare Part B", "Railroad Medicare", "DMERC"],
  },
  { name: "Oscar" },
  { name: "TriWest & TriCare" },
  {
    name: "UnitedHealthcare",
    note: "Contracted with other UHC plans — not all are listed.",
    plans: ["Choice & Choice Plus", "Charter / Charter Plus", "Core / Core Essential", "Heritage Plus / Select", "Navigate / Navigate Plus", "Nexus ACO", "Options PPO", "Passport Connect", "Select / Select Plus", "Medica Choice with UHC", "Choice HMO (referral required)"],
  },
];

const faqs = [
  {
    q: "Do you accept my insurance?",
    a: "We work with most major insurance providers and plans. Coverage varies by policy, and our team is happy to review your benefits and answer coverage questions.",
  },
  {
    q: "How do I know what my insurance covers?",
    a: "Our team completes a detailed benefits review, including copays, deductibles, coinsurance, and any visit or treatment limits — and walks you through it before you start.",
  },
  {
    q: "Who can I contact with insurance or billing questions?",
    a: "Our dedicated insurance specialist can review your benefits, explain coverage and costs, and answer billing questions at every stage of your care.",
  },
  {
    q: "What if I don’t see my plan?",
    a: "We contract with new providers and plans year-round, and AFC is contracted with American Specialty Health (ASH), which includes 37 insurance plans. Give us a call to check.",
  },
];

export default function InsurancePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Insurance", href: "/insurance" }]}
        eyebrow="Insurance & payment"
        title={
          <>
            Covered care, <em>clearly explained.</em>
          </>
        }
        intro="We accept most major insurance plans and run a full verification of your benefits — so you know your costs before treatment starts."
      >
        <Button href="/book">Book & verify benefits</Button>
        <Button href={`tel:${site.phones.newPatients.tel}`} variant="outline" icon={false}>
          Call {site.phones.newPatients.label}
        </Button>
      </PageHero>

      <section className="container-x pb-12">
        <div data-reveal-stagger className="grid gap-3 sm:grid-cols-3">
          {[
            { t: "HSA & FSA", b: "Use pre-tax health savings and flexible spending accounts." },
            { t: "CareCredit", b: "Flexible payment options through our CareCredit partnership." },
            { t: "ASH network", b: "Contracted with American Specialty Health — 37 plans included." },
          ].map((x) => (
            <div key={x.t} className="stage p-6 lg:p-8">
              <h2 className="text-2xl font-medium tracking-[-0.02em]">{x.t}</h2>
              <p className="mt-2 text-muted">{x.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-16 lg:py-24">
        <SectionHeading eyebrow="Carriers" title={<>Plans we <em>work with</em></>} intro="Here are the primary carriers and plans we accept. Don’t see yours? Call — we add plans year-round." />
        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10" data-reveal-stagger>
          {carriers.map((c) => (
            <details key={c.name} className="group [&_summary::-webkit-details-marker]:hidden" open={false}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6">
                <span className="text-2xl font-medium tracking-[-0.02em] lg:text-4xl">{c.name}</span>
                <span className="text-sm text-muted group-open:hidden">{c.plans ? `${c.plans.length}+ plans` : "Details"}</span>
                <span className="hidden text-sm text-muted group-open:inline">Close</span>
              </summary>
              <div className="pb-8">
                {c.note && <p className="mb-4 text-ink-soft">{c.note}</p>}
                {c.plans && (
                  <ul className="flex flex-wrap gap-2">
                    {c.plans.map((p) => (
                      <li key={p} className="rounded-full bg-bone-2 px-3 py-1.5 text-sm">
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-12 pb-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="FAQ" title={<>Insurance <em>questions</em></>} />
        </div>
        <div className="lg:col-span-7">
          <FaqList faqs={faqs} />
        </div>
        <JsonLd data={faqSchema(faqs)} />
      </section>
      <CtaBand />
    </>
  );
}
