import type { Metadata } from "next";
import { site } from "./site";
import type { Location } from "./locations";

/** Appended to page titles by the root layout's title template. */
export const TITLE_SUFFIX = "AFC Chiropractic";
const FULL_BRAND = "AFC Physical Medicine & Chiropractic";

/**
 * Site-wide social card (1200 × 630), drawn by app/opengraph-image.tsx. Listed explicitly because a page's own
 * `openGraph` object replaces the inherited file image; segments with their own opengraph-image still win.
 */
export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "AFC Physical Medicine & Chiropractic Centers: 9 Phoenix-area chiropractic clinics",
  type: "image/png",
} as const;

/**
 * Complete per-page metadata: title, description, canonical, Open Graph and Twitter card.
 *
 * A page's `openGraph`/`twitter` object replaces the layout's wholesale (Next merges metadata shallowly),
 * so every page goes through this helper to keep the site name, locale, URL and image on all of them.
 *
 * @param title Page title without the brand; the layout template appends it. Pass `absoluteTitle` to opt out.
 * @param path  Root-relative canonical path, e.g. "/locations/mesa".
 * @param ownImage The route has its own opengraph-image file; listing the default would override it.
 * @param publishedTime Marks the page as an article (blog posts), with its ISO publish date.
 */
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  ownImage = false,
  publishedTime,
}: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  ownImage?: boolean;
  publishedTime?: string;
}): Metadata {
  const fullTitle = absoluteTitle ?? `${title} | ${TITLE_SUFFIX}`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      ...(!ownImage && { images: [ogImage] }),
    },
    twitter: {
      card: "summary_large_image",
      site: site.twitterHandle,
      title: fullTitle,
      description,
    },
  };
}

/* -------------------------------------------------------------------------------------------------
 * Local SEO: the place name each clinic should rank for, and the neighbouring cities it serves.
 * The old site targeted "chiropractor in <place>, AZ" / "<place> chiropractor near me" per clinic.
 * ------------------------------------------------------------------------------------------------- */

type LocalSeo = { place: string; areaServed: string[] };

const localSeo: Record<string, LocalSeo> = {
  gilbert: { place: "Gilbert", areaServed: ["Gilbert", "Chandler", "Queen Creek"] },
  "desert-ridge": { place: "Desert Ridge, Phoenix", areaServed: ["Phoenix", "Scottsdale", "Paradise Valley", "Cave Creek"] },
  "east-mesa": { place: "East Mesa", areaServed: ["Mesa", "Queen Creek", "Apache Junction", "Gilbert"] },
  mesa: { place: "Mesa", areaServed: ["Mesa", "Gilbert", "Tempe"] },
  peoria: { place: "Peoria", areaServed: ["Peoria", "Glendale", "Sun City"] },
  phoenix: { place: "Phoenix", areaServed: ["Phoenix", "Paradise Valley", "Scottsdale"] },
  "san-tan-valley": { place: "San Tan Valley", areaServed: ["San Tan Valley", "Queen Creek", "Florence"] },
  surprise: { place: "Surprise", areaServed: ["Surprise", "Sun City West", "El Mirage"] },
  "tempe-chandler": { place: "Tempe & Chandler", areaServed: ["Tempe", "Chandler", "Ahwatukee"] },
};

export const localSeoFor = (l: Location): LocalSeo => localSeo[l.slug] ?? { place: l.area, areaServed: [l.city] };

export function locationMetadata(l: Location): Metadata {
  const { place } = localSeoFor(l);
  const head = `Chiropractor in ${place}, AZ`;
  const long = `${head} | ${FULL_BRAND}`;
  return pageMetadata({
    absoluteTitle: long.length <= 68 ? long : `${head} | ${TITLE_SUFFIX}`,
    description: `Chiropractor in ${place}, AZ. AFC ${l.name}: chiropractic care, physical medicine & rehab at ${l.street}, ${l.locality}. Call ${l.phone.label}.`,
    path: `/locations/${l.slug}`,
    ownImage: true,
  });
}

/* -------------------------------------------------------------------------------------------------
 * <title> overrides for service and condition pages. The on-page H1 stays as written in
 * services.ts / conditions.ts; these add the search terms the old site ranked for.
 * ------------------------------------------------------------------------------------------------- */

const seoTitles: Record<string, string> = {
  "/services/chiropractic-care": "Chiropractic Care Near You in Phoenix, AZ",
  "/services/physical-rehabilitation": "Physical Rehabilitation & Therapy in Arizona",
  "/services/medical-modalities": "Medical Modalities & Physical Medicine Treatments",
  "/services/sports-medicine": "Sports Medicine & Sports Injury Chiropractor in AZ",
  "/services/accident-injury": "Car Accident & Injury Chiropractor in Arizona",
  "/services/trigger-point-therapy": "Trigger Point Therapy & Injections in Phoenix, AZ",
  "/services/allergy-testing": "Allergy & Food Sensitivity Testing in Arizona",
  "/services/nutrition-detox": "Nutrition Counseling, Supplements & Detox Support",
  "/services/weight-management": "Weight Loss & Weight Management Support in Arizona",
  "/services/laser-therapy": "Zimmer Opton Pro Laser Therapy in Desert Ridge, AZ",
  "/conditions/back-pain": "Back Pain Treatment & Chiropractor in Phoenix, AZ",
  "/conditions/neck-pain": "Neck Pain Treatment & Chiropractor in Arizona",
  "/conditions/whiplash": "Whiplash Treatment After a Car Accident in Arizona",
  "/conditions/sciatica": "Sciatica Treatment & Chiropractor in Arizona",
  "/conditions/headaches": "Chiropractor for Headaches & Migraines in Arizona",
  "/conditions/knee-pain": "Knee Pain Treatment & Chiropractic Care in Arizona",
  "/conditions/shoulder-pain": "Shoulder Pain Treatment & Chiropractor in Arizona",
  "/conditions/hip-pain": "Hip Pain Treatment & Chiropractic Care in Arizona",
  "/conditions/elbow-pain": "Elbow Pain & Tennis Elbow Treatment in Arizona",
  "/conditions/hand-wrist-pain": "Hand & Wrist Pain Treatment & Chiropractor in AZ",
  "/conditions/leg-pain": "Leg Pain Treatment & Chiropractor in Arizona",
  "/conditions/ankle-pain": "Ankle Pain Treatment & Chiropractor in Arizona",
  "/conditions/foot-pain": "Foot Pain & Plantar Fasciitis Treatment in Arizona",
  "/conditions/tmj": "TMJ & Jaw Pain Treatment in Arizona",
  "/conditions/arthritis": "Arthritis Pain Treatment & Chiropractor in Arizona",
  "/conditions/bursitis": "Bursitis Treatment & Chiropractor in Arizona",
  "/conditions/fibromyalgia": "Fibromyalgia Treatment & Chiropractor in Arizona",
  "/conditions/chronic-pain": "Chronic Pain Treatment & Chiropractor in Arizona",
  "/conditions/sleep-disorders": "Chiropractor for Sleep Problems & Pain in Arizona",
  "/conditions/allergies": "Allergy Treatment & Allergy Testing in Arizona",
  "/conditions/high-blood-pressure": "High Blood Pressure & Chiropractic Care in Arizona",
};

/** Metadata for a service or condition detail page. Falls back to the page's own H1 title. */
export function detailMetadata(path: string, fallbackTitle: string, description: string): Metadata {
  return pageMetadata({ title: seoTitles[path] ?? fallbackTitle, description, path, ownImage: true });
}
