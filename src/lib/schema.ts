import { site } from "./site";
import { locations, type Location, dayNames } from "./locations";

const dayUrl = (d: keyof typeof dayNames) => `https://schema.org/${dayNames[d]}`;

export function clinicSchema(l: Location) {
  return {
    "@context": "https://schema.org",
    "@type": ["Chiropractor", "MedicalClinic"],
    "@id": `${site.url}/locations/${l.slug}#clinic`,
    name: `AFC Physical Medicine & Chiropractic — ${l.name}`,
    url: `${site.url}/locations/${l.slug}`,
    image: `${site.url}${l.image}`,
    telephone: l.phone.tel,
    faxNumber: l.fax,
    email: l.email,
    priceRange: "$$",
    medicalSpecialty: ["Chiropractic", "PhysicalTherapy"],
    paymentAccepted: "Insurance, HSA, FSA, CareCredit, Cash, Credit Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: l.street,
      addressLocality: l.locality,
      addressRegion: "AZ",
      postalCode: l.postalCode,
      addressCountry: "US",
    },
    areaServed: { "@type": "City", name: l.city },
    openingHoursSpecification: l.hours.flatMap((b) =>
      b.ranges.map(([opens, closes]) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: b.days.map(dayUrl),
        opens,
        closes,
      })),
    ),
    parentOrganization: { "@id": `${site.url}/#org` },
  };
}

export function orgSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": `${site.url}/#org`,
    name: site.name,
    alternateName: ["AFC Chiropractic", "Accident Family Care"],
    url: site.url,
    logo: `${site.url}/icon.svg`,
    foundingDate: String(site.foundingYear),
    telephone: site.phones.newPatients.tel,
    description: site.description,
    medicalSpecialty: ["Chiropractic", "PhysicalTherapy"],
    areaServed: "Phoenix metropolitan area, Arizona",
    subOrganization: locations.map((l) => ({ "@id": `${site.url}/locations/${l.slug}#clinic` })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": `${site.url}/#org` },
  };
}
