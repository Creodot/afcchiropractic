/**
 * The production origin. This is the ONE constant to change if the live domain ever changes:
 * canonicals, Open Graph URLs, JSON-LD, sitemap.xml and robots.txt are all derived from it.
 */
export const PRODUCTION_URL = "https://www.afcchiropractic.com";

/** GitHub Pages preview: a static export served under a base path. It is never indexed (see `isPreview`). */
export const PREVIEW_URL = "https://creodot.github.io/afcchiropractic";

/** True for the static export (`GITHUB_PAGES=true`), which is served with trailing slashes. */
const staticExport = process.env.NEXT_PUBLIC_STATIC_DEMO === "true";

/**
 * Where this build is served from, without a trailing slash and including any base path.
 * `NEXT_PUBLIC_SITE_URL` overrides it, e.g. to ship the static export on the production domain.
 */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (staticExport ? PREVIEW_URL : PRODUCTION_URL)).replace(/\/+$/, "");

/** Any build that isn't served from the production origin is kept out of search engines. */
export const isPreview = siteUrl !== PRODUCTION_URL;

/**
 * Absolute URL for a root-relative path ("/locations/mesa", "/photos/x.jpg", "/#org").
 * Page paths get the trailing slash the static export serves them with; files, queries and hashes are left alone.
 */
export function absoluteUrl(path = "/"): string {
  if (path === "/" || path === "") return `${siteUrl}/`;
  const [pathname, suffix = ""] = path.split(/(?=[?#])/, 2);
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  const slash = staticExport && !isFile && !pathname.endsWith("/") ? "/" : "";
  return `${siteUrl}${pathname}${slash}${suffix}`;
}

export const site = {
  name: "AFC Physical Medicine & Chiropractic Centers",
  shortName: "AFC Chiropractic",
  legalName: "AFC Physical Medicine & Chiropractic Centers",
  url: siteUrl,
  description:
    "Looking for a chiropractor near you? AFC Physical Medicine & Chiropractic has 9 Phoenix-area clinics for pain relief and injury recovery. Insurance accepted.",
  foundingYear: 1990,
  phones: {
    newPatients: { label: "480-207-3628", tel: "+14802073628" },
    existingPatients: { label: "480-405-8081", tel: "+14804058081" },
  },
  referralFax: "888-503-3312",
  /** Shared AFC privacy policy, hosted on the group site (the old site linked here as well). */
  privacyPolicy: "https://www.afcmed.com/privacy-policy.html",
  /** Official profiles, carried over from the previous site. Used as schema.org `sameAs`. */
  social: [
    { name: "Facebook", url: "https://www.facebook.com/AFCChiropractic" },
    { name: "Instagram", url: "https://www.instagram.com/afc_chiropractic/" },
    { name: "X (Twitter)", url: "https://twitter.com/AFCChiropractic" },
    { name: "YouTube", url: "https://www.youtube.com/channel/UCGh6YTIzoFN5CGSe2xIstww" },
  ],
  twitterHandle: "@AFCChiropractic",
  /** Search Console / Meta ownership tokens from the previous site, so verification survives the relaunch. */
  verification: {
    google: ["Rmz0S7yZCZTKCAAzFKrcbvO9ZK7-23C0uumjD7GTXps", "GgKRUqom6jcKuC6vAmz2X7EUNYPxda38O9SfROBIRo0"],
    facebookDomain: "22uaeeuwk9fpsv8lhqa8fa0m4gn238",
  },
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Conditions", href: "/conditions" },
  { label: "Locations", href: "/locations" },
  { label: "Our Team", href: "/team" },
  { label: "Insurance", href: "/insurance" },
  { label: "About", href: "/about" },
] as const;

export const firstVisit = [
  {
    title: "Physical exam",
    body: "A hands-on exam with a Doctor of Chiropractic to understand how you move and where it hurts.",
  },
  {
    title: "Medical consultation",
    body: "A full consultation with one of our medical providers, so both sides of your care start on the same page.",
  },
  {
    title: "In-house X-rays",
    body: "If they're clinically needed, imaging happens on-site. No second appointment across town.",
  },
  {
    title: "Report of findings",
    body: "We walk you through what we found in plain language, including what's likely driving your pain.",
  },
  {
    title: "Your personal plan",
    body: "Treatment recommendations built around your goals, with your benefits verified before you commit.",
  },
] as const;

export const homeFaqs = [
  {
    q: "What conditions can chiropractic care help with?",
    a: "Chiropractic care supports more than back pain. It can improve headaches, sciatica, sports injuries, whiplash, and chronic joint discomfort. By restoring proper spinal alignment, your body functions more efficiently and heals more naturally.",
  },
  {
    q: "How does a physical medicine center differ from a traditional clinic?",
    a: "Unlike a standard clinic, a physical medicine center integrates chiropractic, medical, and holistic treatments. This approach addresses the root cause of your symptoms, not just the pain, and focuses on long-term health and mobility.",
  },
  {
    q: "How quickly will I see results?",
    a: "Some patients notice improvement within the first few visits, while others need more time, depending on their condition. Our goal is both quick relief and long-term recovery, giving you tools for lasting wellness.",
  },
  {
    q: "Do I need a referral to see a chiropractor at AFC?",
    a: "In most cases, you do not need a referral to schedule an appointment with a chiropractor. If you're being treated for a specific medical condition, your primary physician may recommend integrating chiropractic care into your overall treatment plan.",
  },
  {
    q: "Do you accept my insurance?",
    a: "We work with most major insurance providers and plans, including Aetna, BCBS, Cigna, UnitedHealthcare, Medicare and AHCCCS plans. We also accept HSA and FSA, and partner with CareCredit. Our insurance specialist verifies your benefits before treatment so there are no surprises.",
  },
];
