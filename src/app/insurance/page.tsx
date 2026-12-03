import type { Metadata } from "next";
import { PageHero, FaqList, faqSchema } from "@/components/blocks";
import { Button, JsonLd, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Insurance We Accept: Aetna, BCBS, Cigna, Medicare",
  description:
    "A chiropractor that takes insurance: AFC accepts Aetna, BCBS, Cigna, UnitedHealthcare, Medicare, AHCCCS and more, plus HSA, FSA and CareCredit.",
  path: "/insurance",
});

const carriers: { name: string; note?: string; plans?: string[] }[] = [
  {
    name: "Aetna",
    note: "Contracted with over a hundred Aetna plans — not all are listed.",
    plans: [
      "2019 Aetna Premier Care Network (APCN) – Open Access Aetna Select",
      "Aetna Choice POS (Aetna HealthFund)",
      "2018 Aetna Premier Care Network (APCN)",
      "2019 Aetna Premier Care Network (APCN) – Choice POS II",
      "Aetna HealthFund Aetna Health Network Option (Open Access)",
      "Aetna Premier Care Network Plus",
      "Aetna Select",
      "Aetna Medicare Plan (PPO)",
      "AHF Managed Choice POS",
      "AHF OA Aetna Health Network Only",
      "AHF OA Aetna Health Network Option",
      "AHF OA Elect Choice EPO",
      "AHF OA Elect Choice Tiered",
      "AHF OA Managed Choice POS",
      "AHF Open Choice PPO",
      "Arizona HMO",
      "Arizona Open Choice PPO",
      "Banner Choice POS II Multi Tier",
      "Elect Choice EPO",
      "Elect Choice EPO (Open Access)",
      "HMO (Open Access)",
      "HMO / Health Network Only",
      "Managed Choice POS HDHP",
      "Managed Choice POS",
      "Managed Choice POS (Open Access)",
      "OA Elect Choice EPO",
      "OA Managed Choice",
      "Open Choice PPO",
      "PPOQ POS",
      "Savings Plus of Arizona",
    ],
  },
  { name: "AHCCCS", note: "Arizona Health Care Cost Containment System. Contracted with several AHCCCS plans — call us to check if we accept yours." },
  {
    name: "Blue Cross Blue Shield",
    note: "Contracted with any out-of-state plans that use the local AZ PPO network providers.",
    plans: ["BCBS of Arizona", "BCBS of Illinois", "BCBS of Minnesota", "BCBS of Georgia", "BCBS of California", "Anthem BCBS", "AmeriBen", "Zenith Administrators", "Gilsbar Meritain", "Southwest Service Administrators"],
  },
  {
    name: "Cigna",
    note: "Contracted with other Cigna plans — not all are listed.",
    plans: [
      "Open Access HMO (referral required)",
      "Open Access Plus",
      "POS Open Access",
      "Network POS, PPO or EPO",
      "PPO and OAP",
      "Cigna Global Health Benefits Plans",
      "Cigna Choice Fund",
      "Cigna Choice Fund Open Access Plus",
      "Shared Administration PPO",
      "Shared Administration Open Access Plus",
      "Strategic Alliance Open Access Plus",
    ],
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
    plans: [
      "Choice & Choice Plus",
      "Choice HMO (referral required)",
      "All Savers",
      "Charter / Charter Balanced",
      "Charter Plus",
      "Charter HMO / Charter Balanced HMO / Charter Plus HMO (referral required)",
      "Choice with Harvard Pilgrim",
      "Choice Plus with Harvard Pilgrim",
      "Core",
      "Core Essential",
      "Core HMO / Core Essential HMO",
      "Heritage Plus",
      "Heritage Select POS / HMO (referral required for HMO)",
      "Heritage Select EPO",
      "Heritage Select Advantage (IA, AR, GA, NC, SC, TN)",
      "Navigate HMO / Navigate Balanced HMN / Navigate Plus HMN",
      "Navigate Balanced",
      "Navigate Plus",
      "NexusACO R / NexusACO RB",
      "NexusACO RP",
      "NexusACO OA & OAP",
      "NexusACO PPO",
      "Options PPO",
      "Options PPO with Harvard Pilgrim",
      "Passport Connect Choice",
      "Passport Connect Choice Plus",
      "Select",
      "Select HMO (referral required)",
      "Select Plus",
      "W500 Emergent Wrap",
      "Medica Choice with UHC Choice Plus",
      "Community Plan",
    ],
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
          {carriers.map((c) =>
            c.note ? (
              <details key={c.name} data-accordion className="group [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6">
                  <span className="text-2xl font-medium tracking-[-0.02em] lg:text-4xl">{c.name}</span>
                  <span className="text-sm text-muted group-open:hidden">{c.plans ? `${c.plans.length} plans listed` : "Details"}</span>
                  <span className="hidden text-sm text-muted group-open:inline">Close</span>
                </summary>
                <div className="pb-8">
                  <p className="mb-4 text-ink-soft">{c.note}</p>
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
            ) : (
              <div key={c.name} className="flex items-center justify-between gap-6 py-6">
                <span className="text-2xl font-medium tracking-[-0.02em] lg:text-4xl">{c.name}</span>
                <span className="text-sm text-muted">Accepted</span>
              </div>
            ),
          )}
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
    </>
  );
}
