import type { Location } from "./locations";
import type { Service } from "./services";
import type { Condition } from "./conditions";

/**
 * Old Weebly URL → new URL, for every page in the old site's sitemap.xml (193 URLs).
 *
 * One source of truth with three consumers:
 *  - next.config.ts turns it into 301s when the site runs on a server;
 *  - scripts/legacy-redirects.mjs writes a redirect stub page per old URL into the static export;
 *  - the same script writes the resolved table to redirects/legacy-url-map.json for people and other hosts.
 *
 * This file must stay free of runtime imports: the script loads it directly with Node.
 */

/** Old clinic key (as used in old slugs) → new location slug. */
const clinic = {
  gilbert: "gilbert",
  "desert-ridge": "desert-ridge",
  "east-mesa": "east-mesa",
  mesa: "mesa",
  peoria: "peoria",
  phoenix: "phoenix",
  "san-tan": "san-tan-valley",
  surprise: "surprise",
  tempe: "tempe-chandler",
} as const;

const loc = (slug: string) => `/locations/${slug}`;

/** Provider bio pages → the clinic page that now lists that provider (each bio targeted "chiropractor <city> AZ"). */
const bios: Record<string, string> = {
  "/ryan-sculley-dc.html": "gilbert",
  "/damian-scelfo-dc.html": "gilbert",
  "/isabel-ramirez-dc.html": "gilbert",
  "/natalie-fahs-pa-c.html": "gilbert",
  "/katelyn-hannabach-pa.html": "gilbert",
  "/dr-jace-nybo-dc.html": "east-mesa",
  "/bryce-hendy-dc.html": "east-mesa",
  "/joshua-gothelf-pa-c.html": "east-mesa",
  "/kamryn-hinson-pa-c.html": "east-mesa",
  "/petula-gillingham-dc.html": "mesa",
  "/jennifer-forbes-dc.html": "mesa",
  "/wesley-schrimsher-dc.html": "mesa",
  "/gianni-moshero-pa-c.html": "mesa",
  "/linzie-gaddie-pa-c.html": "mesa",
  "/benjamin-glasman-dc.html": "tempe-chandler",
  "/zachary-bartlett-pa-c.html": "tempe-chandler",
  "/jessica-turner-loacutepez-dc.html": "surprise",
  "/victoria-hall-dc.html": "surprise",
  "/vanessa-olds-pa.html": "surprise",
  "/christine-o-briones-pa-c.html": "surprise",
  "/paul-dickerson-dc.html": "peoria",
  "/bianca-leung-pa-c-rd.html": "peoria",
  "/louis-bock-dc.html": "san-tan-valley",
  "/carson-church-dc.html": "san-tan-valley",
  "/mariam-hanna-pa-c.html": "san-tan-valley",
  "/jennifer-bush-dc.html": "desert-ridge",
  "/mario-portillo-dc.html": "desert-ridge",
  "/joel-newberg-dc.html": "desert-ridge",
  "/connor-gorman-pa-c.html": "desert-ridge",
  "/emelia-pearlman-pa-c.html": "desert-ridge",
  "/addison-knutson-dc.html": "phoenix",
  "/erica-vice-pa-c.html": "phoenix",
  "/john-ham-pa-c.html": "phoenix",
};

/** Per-clinic utility pages: online booking, patient forms, Spanish new-patient pages, records requests, ad landing pages. */
const perClinic: Record<string, string> = {
  // <clinic>-online-booking.html → booking form with the clinic preselected
  ...Object.fromEntries(Object.entries(clinic).map(([old, slug]) => [`/${old}-online-booking.html`, `/book?location=${slug}`])),
  // patient forms → clinic page
  "/gilbert-patient-forms.html": loc("gilbert"),
  "/desert-ridge-patient-forms.html": loc("desert-ridge"),
  "/e-mesa-patient-forms.html": loc("east-mesa"),
  "/mesa-patient-forms.html": loc("mesa"),
  "/peoria-patient-forms.html": loc("peoria"),
  "/phoenix-patient-forms.html": loc("phoenix"),
  "/san-tan-patients-forms.html": loc("san-tan-valley"),
  "/surprise-patients-forms.html": loc("surprise"),
  "/tempe-patient-forms.html": loc("tempe-chandler"),
  // Spanish new-patient pages → clinic page (no Spanish pages on the new site yet)
  "/np-spanish-gilbert.html": loc("gilbert"),
  "/np-spanish-e-mesa.html": loc("east-mesa"),
  "/np-spanish-mesa.html": loc("mesa"),
  "/np-spanish-phoenix.html": loc("phoenix"),
  "/np-spanish-san-tan.html": loc("san-tan-valley"),
  "/np-spanish-surprise.html": loc("surprise"),
  // records / PHI request pages → clinic page
  "/rphigil.html": loc("gilbert"),
  "/rphidr.html": loc("desert-ridge"),
  "/rphiem.html": loc("east-mesa"),
  "/rphimesa.html": loc("mesa"),
  "/rphipeo.html": loc("peoria"),
  "/rphiphx.html": loc("phoenix"),
  "/rphist.html": loc("san-tan-valley"),
  "/rphisur.html": loc("surprise"),
  "/rphitem.html": loc("tempe-chandler"),
  // campaign / landing pages → clinic page
  "/cc-gilbert.html": loc("gilbert"),
  "/cc-desert-ridge.html": loc("desert-ridge"),
  "/parnp-mesa.html": loc("mesa"),
  "/parnp-east-mesa.html": loc("east-mesa"),
  "/parnp-desert-ridge.html": loc("desert-ridge"),
  "/chiropractor-clinic-in-peoria-az.html": loc("peoria"),
  "/chiropractor-consultation-in-peoria.html": loc("peoria"),
  "/chronic-pain-treatment-in-peoria.html": loc("peoria"),
  "/accident-injury-chiropractic-care-in-peoria-az.html": loc("peoria"),
};

const general: Record<string, string> = {
  "/index.html": "/",
  "/about-afc.html": "/about",
  "/our-approach.html": "/about",
  "/our-story.html": "/about",
  "/afc-gives-back.html": "/about",
  "/myths-debunked.html": "/about",
  "/take-a-tour.html": "/about",
  "/careers.html": "/about",
  "/employment-with-afc.html": "/about",
  "/our-team.html": "/team",
  "/dr-kevin-turner.html": "/team",
  "/dr-paul-laven.html": "/team",
  "/dr-janet-paige.html": "/team",
  "/carley-abbott-pa-c.html": "/team",
  "/our-services.html": "/services",
  "/spanish-chiropractic-care.html": "/services/chiropractic-care",
  "/what-we-treat.html": "/conditions",
  "/clinic-locations.html": "/locations",
  "/appointments.html": "/book",
  "/multilocation-online-booking.html": "/book",
  "/fb-multilocation-online-booking.html": "/book",
  "/patient-portal.html": "/book",
  "/insurance-coverage.html": "/insurance",
  "/afc-blog.html": "/conditions",
  // The group's privacy policy lives on afcmed.com (the old site linked there too).
  "/privacy-policy.html": "https://www.afcmed.com/privacy-policy.html",
  "/terms--condtions.html": "/",
};

/**
 * Blog posts (/afc-blog/<slug>). The new site has no blog, so each post goes to the page covering its topic.
 * First matching rule wins; anything unmatched falls back to /conditions.
 */
const blogRules: [RegExp, string][] = [
  [/insurance/, "/insurance"],
  [/allerg|getting-sick/, "/services/allergy-testing"],
  [/sciatica/, "/conditions/sciatica"],
  [/knee/, "/conditions/knee-pain"],
  [/c1-adjustment/, "/conditions/neck-pain"],
  [/car-accident|personal-injury/, "/services/accident-injury"],
  [/golf|pickleball|sports/, "/services/sports-medicine"],
  [/physical-therapist/, "/services/physical-rehabilitation"],
  [/back-pain|back-neck|spine|posture/, "/conditions/back-pain"],
  [/chronic|wrist/, "/conditions"],
  [/chiropract/, "/services/chiropractic-care"],
];

export const blogSlugs = [
  "c1-adjustment-cracking-high-blood-pressure",
  "bringing-knee-pain-relief-through-holistic-care",
  "the-top-3-knee-pain-causes",
  "chiropractic-care-for-sciatica",
  "chiropractic-for-back-pain",
  "how-to-prevent-getting-sick",
  "unlocking-wellness-the-transformative-power-of-chiropractic-care-for-a-pain-free-life",
  "swing-pain-free-the-golfers-guide-to-tackling-elbow-woes-with-chiropractic-care",
  "voted-best-chiropractor-2023-your-path-to-exceptional-care-and-lasting-wellness",
  "unlocking-relief-chiropractic-care-for-chronic-pain-management",
  "unlocking-relief-personal-injury-treatment-with-chiropractors-at-afc-physical-medicine-chiropractic",
  "finding-relief-dealing-with-chronic-pain-through-chiropractic-care-at-afc-physical-medicine-chiropractic",
  "discover-relief-allergy-testing-and-treatment-at-afc-allergy-in-tempe-phoenix-and-surprise-az",
  "best-chiropractic-care-in-arizona-afc-physical-medicine-chiropractic-for-personal-injury-sports-injury-and-chronic-pain-relief",
  "allergy-testing-in-tempe-surprise-and-phoenix",
  "arizona-allergy-testing-at-afc-med",
  "free-virtual-allergy-consults-expert-care-from-the-comfort-of-your-home",
  "free-allergy-consultation-in-tempe-surprise-phoenix-az-afc-med",
  "free-virtual-allergy-consults-are-here-afc-med-makes-getting-relief-easier-than-ever",
  "allergy-testing-in-phoenix-tempe-surprise-az-find-your-triggers-at-afc-med",
  "afc-med-arizona-allergy-testing-find-your-triggers-finally-get-relief",
  "stop-suffering-from-allergies-afc-med-offers-a-free-virtual-allergy-consultation",
  "afc-med-allergy-testing-in-tempe-surprise-phoenix-az-find-your-triggers-and-get-real-relief",
  "free-virtual-allergy-consultation-afc-med",
  "allergy-testing-in-surprise-tempe-phoenix-az-afc-med",
  "free-virtual-allergy-consultation-get-expert-allergy-relief-from-home",
  "allergy-testing-in-phoenix-tempe-surprise-az-afc-med-has-answers",
  "chiropractic-care-for-wrist-pain-causes-treatment-and-everyday-relief",
  "can-a-chiropractor-help-with-knee-pain",
  "should-i-see-a-chiropractor-after-a-car-accident-the-72-hour-rule-explained",
  "get-a-free-virtual-allergy-consultation-real-relief-without-the-waiting-room",
  "can-seasonal-allergies-turn-into-food-allergies-understanding-the-connection-and-why-testing-matters-in-phoenixs",
  "what-is-a-chronic-injury-a-guide-to-long-term-recovery-for-east-valley-residents",
  "arizona-allergies-why-theyre-so-bad-and-how-getting-allergy-tested-at-afc-med-can-help",
  "can-a-chiropractor-help-with-sciatica-relief-causes-and-treatment-options",
  "how-to-choose-a-local-chiropractic-clinic-you-can-trust",
  "allergy-testing-discover-relief-and-take-control-of-your-health-with-afc-med",
  "how-seasonal-allergies-can-turn-into-food-allergies-understanding-the-connection-with-afc-med",
  "the-impact-of-desk-jobs-on-your-spine-and-joints",
  "chiropractor-or-physical-therapist-which-treatment-is-best-for-you-or-can-you-do-both",
  "stop-guessing-whats-making-you-feel-miserable-afc-med-tests-for-over-45-allergens",
  "can-seasonal-allergies-turn-into-food-allergies-what-you-need-to-know",
  "can-chiropractic-care-help-with-chronic-pain-what-you-should-know",
  "expert-allergy-relief-starts-with-a-free-virtual-consultation-at-afc-med",
  "when-should-you-see-a-chiropractor-signs-you-shouldnt-ignore",
  "allergy-testing-sensitivity-treatment-what-you-need-to-know",
  "food-allergy-testing-food-sensitivity-tests-get-to-the-root-of-your-symptoms",
  "does-afc-med-accept-my-insurance-a-guide-to-coverage-fsa-hsa-options",
  "free-virtual-allergy-consultations-in-phoenix-tempe-surprise-az-afc-med",
  "allergy-testing-and-food-sensitivity-tests-powerful-tools-for-a-healthier-body",
  "common-golf-pickleball-and-hiking-injuries-in-the-east-valley-and-how-to-manage-them",
  "what-causes-back-neck-and-joint-pain-common-signs-you-shouldnt-ignore",
  "how-poor-posture-affects-your-body-and-what-you-can-do-about-it",
  "what-to-expect-at-your-first-chiropractic-appointment-a-step-by-step-guide",
];

const blogTarget = (slug: string) => blogRules.find(([re]) => re.test(slug))?.[1] ?? "/conditions";

/** Older blog URLs still linked from the old home page. */
const oldBlog: Record<string, string> = {
  "/afcgotmyback/knee-pain-relief": "/conditions/knee-pain",
  "/afcgotmyback/knee-pain-causes": "/conditions/knee-pain",
  "/afcgotmyback/c1-adjustment": "/conditions/neck-pain",
};

/** The full table: exact old path → new path (root-relative, no base path, no trailing slash). */
export function buildLegacyRedirects({
  locations,
  services,
  conditions,
  legacyConditionRedirects,
}: {
  locations: Pick<Location, "slug" | "oldPath">[];
  services: Pick<Service, "slug" | "oldPaths">[];
  conditions: Pick<Condition, "slug" | "oldPath">[];
  /** Old condition pages with no one-to-one replacement. */
  legacyConditionRedirects: Record<string, string>;
}): Record<string, string> {
  return {
    ...general,
    ...Object.fromEntries(locations.map((l) => [l.oldPath, loc(l.slug)])),
    ...Object.fromEntries(services.flatMap((s) => s.oldPaths.map((p) => [p, `/services/${s.slug}`]))),
    ...Object.fromEntries(conditions.map((c) => [c.oldPath, `/conditions/${c.slug}`])),
    ...legacyConditionRedirects,
    ...Object.fromEntries(Object.entries(bios).map(([old, slug]) => [old, loc(slug)])),
    ...perClinic,
    ...Object.fromEntries(blogSlugs.map((slug) => [`/afc-blog/${slug}`, blogTarget(slug)])),
    ...oldBlog,
  };
}

/** Catch-alls for server deployments, applied after the exact table. A static host can't express these. */
export const legacyPatterns = [
  { source: "/:name(.*-(?:dc|pa|pa-c|pa-c-rd)).html", destination: "/team", permanent: true },
  // Temporary on purpose: a blog may return at these paths.
  { source: "/afc-blog/:path*", destination: "/conditions", permanent: false },
  { source: "/afcgotmyback/:path*", destination: "/conditions", permanent: false },
];
