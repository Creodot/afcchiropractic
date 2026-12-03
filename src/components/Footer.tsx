import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { locations } from "@/lib/locations";
import { services } from "@/lib/services";
import { nav, site } from "@/lib/site";
import { coords, pos } from "@/lib/geo";
import { withBasePath } from "@/lib/base-path";
import { Logo } from "./ui";
import { CurrentYear } from "./client-bits";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 text-white lg:pb-10">
      <div className="relative lg:min-h-[600px]">
        <div className="relative mx-auto aspect-[1000/513] w-[130%] max-w-none -translate-x-[8%] lg:absolute lg:top-10 lg:right-[-4%] lg:left-[30%] lg:mx-0 lg:w-auto lg:translate-x-0">
          <Image src={withBasePath("/map/valley-freeways-dark.svg")} alt="" fill unoptimized className="select-none" />
          {locations.map((l, i) => (
            <Link
              key={l.slug}
              href={`/locations/${l.slug}`}
              aria-label={`AFC ${l.name}`}
              style={pos(...coords[l.slug])}
              className="group absolute flex -translate-y-1/2 items-center gap-2.5 text-[11.5px] text-white/70 hover:text-white"
            >
              <span
                style={{ animationDelay: `${i * 0.35}s` }}
                className="map-pin relative size-2.5 -translate-x-1/2 rounded-full bg-red ring-[5px] ring-red/20 transition-transform group-hover:scale-125"
              />
              <span className="-ml-1 hidden whitespace-nowrap sm:inline">{l.name}</span>
            </Link>
          ))}
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#0c0c0d_8%,rgba(12,12,13,0)_45%)] lg:bg-[linear-gradient(90deg,#0c0c0d_28%,rgba(12,12,13,0)_62%)]"
        />

        <div className="container-x relative -mt-10 lg:mt-0 lg:pt-24">
          <div className="max-w-[520px]">
            <Logo className="brightness-0 invert" />
            <h2 className="mt-9 text-[2.4rem] font-medium leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[3.5rem]">
              Let’s get you back <span className="text-white/40">to what you love.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-white/65">
              Request a visit online in under a minute, or call and talk to a real person.
            </p>
            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/book"
                className="inline-flex h-[52px] items-center justify-center gap-1.5 rounded-[14px] bg-red px-[22px] text-[15px] font-medium transition-colors hover:bg-red-deep"
              >
                Book an appointment <ArrowRight className="size-3.5" />
              </Link>
              <a
                href={`tel:${site.phones.newPatients.tel}`}
                className="inline-flex h-[52px] items-center justify-center rounded-[14px] border border-white/25 px-[22px] text-[15px] font-medium transition-colors hover:border-white/60"
              >
                {site.phones.newPatients.label}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-x relative">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-16 pb-10 md:grid-cols-4 lg:pt-12">
          <FooterCol title="Services">
            {services.slice(0, 5).map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                {s.name}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="More care">
            {services.slice(5).map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                {s.name}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="AFC">
            {[...nav, { label: "Blog", href: "/blog" }].map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
          </FooterCol>
          <div>
            <h3 className="mb-4 text-[13px] text-white/45">Phones</h3>
            {[
              { who: "New patients", phone: site.phones.newPatients },
              { who: "Existing patients", phone: site.phones.existingPatients },
            ].map(({ who, phone }) => (
              <p key={phone.tel} className="mb-3 text-[13px] text-white/55">
                {who}
                <a href={`tel:${phone.tel}`} className="block text-[18px] text-white hover:text-red">
                  {phone.label}
                </a>
              </p>
            ))}
            <h3 className="mt-7 mb-3 text-[13px] text-white/45">Follow AFC</h3>
            <ul className="flex gap-2">
              {site.social.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`AFC on ${s.name}`}
                    className="grid size-10 place-items-center rounded-xl border border-white/15 text-white/80 transition-colors hover:border-red hover:bg-red hover:text-white"
                  >
                    <SocialIcon name={s.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row md:justify-between">
          <p>
            © <CurrentYear /> {site.name} · 3D skeleton:{" "}
            <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noopener" className="hover:text-white">
              BodyParts3D © DBCLS, CC BY 4.0
            </a>
          </p>
          <p className="max-w-xl md:text-right">
            For information only, not medical advice. For emergencies, call 911. Referral fax {site.referralFax} ·{" "}
            <a href={site.privacyPolicy} target="_blank" rel="noopener" className="hover:text-white">
              Privacy policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-[13px] text-white/45">{title}</h3>
      <ul className="space-y-2.5 text-[13.5px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-white/85 transition-colors hover:text-red">
        {children}
      </Link>
    </li>
  );
}

/** Brand marks (lucide-react ships no brand icons). */
function SocialIcon({ name }: { name: (typeof site.social)[number]["name"] }) {
  const common = { "aria-hidden": true, viewBox: "0 0 24 24", className: "size-[18px]" } as const;
  switch (name) {
    case "Facebook":
      return (
        <svg {...common} fill="currentColor">
          <path d="M9.1 23.7v-8H6.6V12h2.5v-1.6c0-4.1 1.8-6 5.9-6 .8 0 2.1.2 2.6.3v3.3l-1.4-.1c-2 0-2.8.8-2.8 2.7V12h3.9l-.7 3.7h-3.2v8.3C19.4 23.2 24 18.2 24 12 24 5.4 18.6 0 12 0S0 5.4 0 12c0 5.6 3.9 10.4 9.1 11.7Z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
        </svg>
      );
    case "X (Twitter)":
      return (
        <svg {...common} fill="currentColor">
          <path d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9Zm-1.3 19.4h2L6.5 3.2H4.3Z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg {...common} fill="currentColor">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.5 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
  }
}
