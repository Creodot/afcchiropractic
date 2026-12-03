import Link from "next/link";
import { locations } from "@/lib/locations";
import { services } from "@/lib/services";
import { nav, site } from "@/lib/site";
import { Button, Logo } from "./ui";
import { CurrentYear } from "./client-bits";
import { Contours } from "./Contours";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white pb-28 lg:pb-10">
      <section className="container-x py-16 lg:py-24">
        <div className="stage flex flex-col items-center px-6 py-16 text-center sm:py-20 lg:py-28">
          <Contours className="absolute inset-0 -z-10 size-full text-ink/[0.07]" />
          <h2 className="display max-w-2xl text-balance text-[2.25rem] sm:text-5xl lg:text-[3.75rem]">
            Let’s get you back <em>to what you love.</em>
          </h2>
          <p className="mt-5 max-w-sm text-[17px] text-ink-soft">
            Request a visit online in under a minute, or call and talk to a real person.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button href="/book" size="lg">
              Book an appointment
            </Button>
            <Button href={`tel:${site.phones.newPatients.tel}`} variant="outline" size="lg" icon={false}>
              Call {site.phones.newPatients.label}
            </Button>
          </div>
        </div>
      </section>

      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line py-16 md:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              Integrated chiropractic and physical medicine since {site.foundingYear}. Nine clinics across the Valley,
              one practitioner who knows your name.
            </p>
            <dl className="mt-8 grid max-w-xs grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-muted">New patients</dt>
                <dd>
                  <a className="text-ink hover:text-red" href={`tel:${site.phones.newPatients.tel}`}>
                    {site.phones.newPatients.label}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Existing patients</dt>
                <dd>
                  <a className="text-ink hover:text-red" href={`tel:${site.phones.existingPatients.tel}`}>
                    {site.phones.existingPatients.label}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <FooterCol title="Locations" className="lg:col-span-3">
            {locations.map((l) => (
              <FooterLink key={l.slug} href={`/locations/${l.slug}`}>
                {l.name}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Services" className="lg:col-span-3">
            {services.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                {s.name}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="AFC" className="lg:col-span-2">
            {nav.map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
            <FooterLink href="/book">Book online</FooterLink>
          </FooterCol>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted md:flex-row md:justify-between">
          <p>
            © <CurrentYear /> {site.name}
            <br />
            3D skeleton:{" "}
            <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noopener" className="hover:text-ink">
              BodyParts3D © DBCLS, CC BY 4.0
            </a>
          </p>
          <p className="max-w-2xl md:text-right">
            For information only, not medical advice. For emergencies, call 911. New patient referral fax:{" "}
            {site.referralFax}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="mb-4 text-[13px] text-muted">{title}</h3>
      <ul className="space-y-2 text-[14px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-ink-soft transition-colors hover:text-red">
        {children}
      </Link>
    </li>
  );
}
