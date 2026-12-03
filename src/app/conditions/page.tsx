import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/blocks";
import { conditions } from "@/lib/conditions";
import { JsonLd } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { itemListSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Conditions We Treat: Back, Neck & Joint Pain",
  description:
    "Back pain, neck pain, sciatica, whiplash, headaches, knee, shoulder and hip pain: how AFC's Arizona chiropractors evaluate and treat common conditions.",
  path: "/conditions",
});

const groups = ["Back, Neck & Spine", "Joints & Mobility", "Chronic & Neurological"] as const;

export default function ConditionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Conditions", href: "/conditions" }]}
        eyebrow="Conditions we treat"
        title={
          <>
            Find the cause, <em>not just the pain.</em>
          </>
        }
        intro="Every plan starts with an evaluation of what’s actually driving your symptoms. Here are the conditions we see most often."
      />
      <section className="container-x space-y-16 pb-16 lg:space-y-24">
        {groups.map((g) => (
          <div key={g} className="grid gap-6 lg:grid-cols-12">
            <h2 data-reveal className="text-sm font-medium uppercase tracking-[0.14em] text-muted lg:col-span-3 lg:pt-8">
              {g}
            </h2>
            <ul className="border-t border-ink/10 lg:col-span-9" data-reveal-stagger>
              {conditions
                .filter((c) => c.group === g)
                .map((c) => (
                  <li key={c.slug} className="border-b border-ink/10">
                    <Link href={`/conditions/${c.slug}`} className="group flex items-center justify-between gap-6 py-6 lg:py-8">
                      <span>
                        <span className="block text-3xl font-medium tracking-[-0.03em] transition-colors group-hover:text-red lg:text-5xl">
                          {c.name}
                        </span>
                        <span className="mt-2 block max-w-lg text-[15px] text-muted">{c.summary}</span>
                      </span>
                      <span className="grid size-12 shrink-0 place-items-center rounded-full border border-ink/15 transition-[transform,background-color,color] duration-500 group-hover:rotate-45 group-hover:bg-red group-hover:text-white">
                        <ArrowUpRight className="size-5" />
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
        <p data-reveal className="max-w-2xl text-ink-soft">
          We also see patients for ankle, foot, elbow, hand and wrist pain, TMJ, arthritis, bursitis, fibromyalgia, sleep
          issues and more. Not sure if we can help? Call your nearest clinic and ask.
        </p>
      </section>
      <JsonLd data={itemListSchema("Conditions treated at AFC", conditions.map((c) => ({ name: c.name, href: `/conditions/${c.slug}` })))} />
    </>
  );
}
