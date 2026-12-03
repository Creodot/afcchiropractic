import { absoluteUrl, site } from "./site";
import { locations, type Location, dayNames, mapsUrl } from "./locations";
import { coords } from "./geo";
import { services, getService, type Service, type Faq } from "./services";
import type { Condition } from "./conditions";
import { team, supervisingPhysicians, teamAt, type Provider } from "./team";
import { localSeoFor, ogImage } from "./seo";

/**
 * schema.org JSON-LD. Every node that other nodes point at has a stable `@id`, so the per-page
 * snippets (organization, website, clinic, breadcrumbs, FAQ…) resolve into one connected graph.
 */

const CONTEXT = "https://schema.org";
const ORG_ID = absoluteUrl("/#org");
const WEBSITE_ID = absoluteUrl("/#website");
const clinicId = (slug: string) => absoluteUrl(`/locations/${slug}#clinic`);
const BLOG_ID = absoluteUrl("/blog#blog");
const postUrl = (slug: string) => absoluteUrl(`/blog/${slug}`);
const dayUrl = (d: keyof typeof dayNames) => `https://schema.org/${dayNames[d]}`;

/** schema.org has no "Chiropractic" MedicalSpecialty; these are the closest valid enumeration members. */
const SPECIALTIES = ["https://schema.org/Musculoskeletal", "https://schema.org/Physiotherapy"];

const SERVED_CITIES = [
  "Phoenix",
  "Gilbert",
  "Mesa",
  "Tempe",
  "Chandler",
  "Peoria",
  "Surprise",
  "San Tan Valley",
  "Scottsdale",
  "Glendale",
  "Queen Creek",
];

const SAME_AS = site.social.map((s) => s.url);

const city = (name: string) => ({
  "@type": "City",
  name,
  containedInPlace: { "@type": "State", name: "Arizona" },
});

/** MedicalTest for diagnostics, MedicalProcedure for injections/laser, MedicalTherapy for everything else. */
function therapyType(slug: string) {
  if (slug === "allergy-testing") return "MedicalTest";
  if (slug === "laser-therapy") return "MedicalProcedure";
  return "MedicalTherapy";
}

const therapyRef = (s: Service) => ({
  "@type": therapyType(s.slug),
  "@id": absoluteUrl(`/services/${s.slug}#service`),
  name: s.name,
  url: absoluteUrl(`/services/${s.slug}`),
});

function personSchema(p: Provider) {
  const [credential] = p.credentials.split(",");
  return {
    "@type": "Person",
    name: p.name,
    honorificSuffix: p.credentials,
    jobTitle: p.role,
    image: absoluteUrl(p.image),
    ...(p.specialty && { knowsAbout: p.specialty }),
    hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: credential.trim() },
    worksFor: { "@id": p.location ? clinicId(p.location) : ORG_ID },
  };
}

/** The brand: one MedicalOrganization that owns all nine clinics. Rendered on every page by the root layout. */
export function orgSchema() {
  return {
    "@context": CONTEXT,
    "@type": "MedicalOrganization",
    "@id": ORG_ID,
    name: site.name,
    legalName: site.legalName,
    alternateName: ["AFC Chiropractic", "AFC Physical Medicine & Chiropractic", "Accident Family Care"],
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      "@id": absoluteUrl("/#logo"),
      url: absoluteUrl("/brand/afc-logo.svg"),
      caption: site.name,
    },
    image: absoluteUrl(ogImage.url),
    description: site.description,
    slogan: "All-in-one care to end your chronic pain.",
    foundingDate: String(site.foundingYear),
    telephone: site.phones.newPatients.tel,
    faxNumber: site.referralFax,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "New patient appointments",
        telephone: site.phones.newPatients.tel,
        areaServed: "US-AZ",
      },
      {
        "@type": "ContactPoint",
        contactType: "Existing patients",
        telephone: site.phones.existingPatients.tel,
        areaServed: "US-AZ",
      },
    ],
    sameAs: SAME_AS,
    medicalSpecialty: SPECIALTIES,
    isAcceptingNewPatients: true,
    areaServed: SERVED_CITIES.map(city),
    availableService: services.map(therapyRef),
    subOrganization: locations.map((l) => ({ "@id": clinicId(l.slug) })),
  };
}

export function websiteSchema() {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    inLanguage: "en-US",
    publisher: { "@id": ORG_ID },
  };
}

/** One clinic as a local business. `full` adds the care team; list pages use the lighter version. */
export function clinicSchema(l: Location, { full = true }: { full?: boolean } = {}) {
  const [latitude, longitude] = coords[l.slug] ?? [];
  const url = absoluteUrl(`/locations/${l.slug}`);
  const offered = l.services.map(getService).filter((s) => s !== undefined);
  return {
    "@context": CONTEXT,
    "@type": "MedicalClinic",
    "@id": clinicId(l.slug),
    name: `AFC Physical Medicine & Chiropractic — ${l.name}`,
    alternateName: `AFC Chiropractic ${l.name}`,
    description: l.intro,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(l.image),
    logo: { "@id": absoluteUrl("/#logo") },
    telephone: l.phone.tel,
    faxNumber: l.fax,
    email: l.email,
    priceRange: "$$",
    currenciesAccepted: "USD",
    paymentAccepted: "Insurance, HSA, FSA, CareCredit, Cash, Credit Card",
    medicalSpecialty: SPECIALTIES,
    isAcceptingNewPatients: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: l.street,
      addressLocality: l.locality,
      addressRegion: "AZ",
      postalCode: l.postalCode,
      addressCountry: "US",
    },
    ...(latitude !== undefined && {
      geo: { "@type": "GeoCoordinates", latitude, longitude },
    }),
    hasMap: mapsUrl(l),
    areaServed: localSeoFor(l).areaServed.map(city),
    openingHoursSpecification: l.hours.flatMap((b) =>
      b.ranges.map(([opens, closes]) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: b.days.map(dayUrl),
        opens,
        closes,
      })),
    ),
    availableService: offered.map(therapyRef),
    sameAs: SAME_AS,
    parentOrganization: { "@id": ORG_ID },
    ...(full && { employee: teamAt(l.slug).map(personSchema) }),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.href),
    })),
  };
}

/** Generic page node tying a URL to the website and the organization. */
export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
  about,
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "MedicalWebPage";
  about?: object;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": CONTEXT,
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    about: about ?? { "@id": ORG_ID },
    primaryImageOfPage: absoluteUrl(ogImage.url),
  };
}

/** A treatment page: the page itself plus the therapy it describes, offered by the clinics that provide it. */
export function serviceSchema(s: Service) {
  const at = locations.filter((l) => l.services.includes(s.slug));
  const therapy = {
    ...therapyRef(s),
    alternateName: s.title,
    description: s.metaDescription,
    image: absoluteUrl(s.image),
    relevantSpecialty: SPECIALTIES,
  };
  return [
    webPageSchema({
      path: `/services/${s.slug}`,
      name: s.title,
      description: s.metaDescription,
      type: "MedicalWebPage",
      about: therapy,
    }),
    {
      "@context": CONTEXT,
      "@type": "Service",
      "@id": absoluteUrl(`/services/${s.slug}#offer`),
      name: s.name,
      serviceType: s.name,
      description: s.summary,
      url: absoluteUrl(`/services/${s.slug}`),
      category: "Chiropractic & physical medicine",
      provider: { "@id": ORG_ID },
      areaServed: [...new Set(at.flatMap((l) => localSeoFor(l).areaServed))].map(city),
      availableChannel: at.map((l) => ({
        "@type": "ServiceChannel",
        name: `AFC ${l.name}`,
        serviceUrl: absoluteUrl(`/locations/${l.slug}`),
        servicePhone: { "@type": "ContactPoint", telephone: l.phone.tel },
        serviceLocation: { "@id": clinicId(l.slug) },
      })),
    },
  ];
}

export function conditionSchema(c: Condition) {
  const treatments = c.treatments.map(getService).filter((s) => s !== undefined);
  return webPageSchema({
    path: `/conditions/${c.slug}`,
    name: c.title,
    description: c.metaDescription,
    type: "MedicalWebPage",
    about: {
      "@type": "MedicalCondition",
      "@id": absoluteUrl(`/conditions/${c.slug}#condition`),
      name: c.name,
      description: c.summary,
      url: absoluteUrl(`/conditions/${c.slug}`),
      signOrSymptom: c.symptoms.map((name) => ({ "@type": "MedicalSignOrSymptom", name })),
      riskFactor: c.causes.map((name) => ({ "@type": "MedicalRiskFactor", name })),
      possibleTreatment: treatments.map(therapyRef),
      relevantSpecialty: SPECIALTIES,
    },
  });
}

/** Ordered list of links, for index pages (services, conditions, locations). */
export function itemListSchema(name: string, items: { name: string; href: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absoluteUrl(it.href),
    })),
  };
}

/** Every provider, for the team page. */
export function teamSchema() {
  return {
    "@context": CONTEXT,
    "@type": "ItemList",
    name: "AFC chiropractors, physician assistants and supervising physicians",
    itemListElement: [...team, ...supervisingPhysicians].map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: personSchema(p),
    })),
  };
}

/** One blog post. AFC (the organization) is both author and publisher, as on the old blog ("AFC Chiropractors"). */
export function blogPostingSchema(p: { slug: string; title: string; description: string; date: string; image: string }) {
  const url = postUrl(p.slug);
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: p.title.length > 110 ? `${p.title.slice(0, 107)}…` : p.title,
    description: p.description,
    image: absoluteUrl(p.image),
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: "en-US",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": BLOG_ID },
  };
}

/** The blog itself, listing its posts. */
export function blogSchema(posts: { slug: string; title: string; date: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "Blog",
    "@id": BLOG_ID,
    url: absoluteUrl("/blog"),
    name: "AFC Chiropractic Blog",
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      "@id": `${postUrl(p.slug)}#article`,
      headline: p.title,
      url: postUrl(p.slug),
      datePublished: p.date,
    })),
  };
}
