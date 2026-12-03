import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { isPreview, site } from "@/lib/site";
import { pageMetadata, TITLE_SUFFIX } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HiddenOn } from "@/components/client-bits";
import { MobileBookBar } from "@/components/MobileBookBar";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { AccordionMotion } from "@/components/motion/AccordionMotion";
import { JsonLd } from "@/components/ui";
import { orgSchema, websiteSchema } from "@/lib/schema";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const HOME_TITLE = "Chiropractor Near Me in Phoenix, AZ | AFC Chiropractic";

const home = pageMetadata({
  absoluteTitle: HOME_TITLE,
  description: site.description,
  path: "/",
});

export const metadata: Metadata = {
  ...home,
  // Canonicals, og:url and og:image are written as root-relative paths and resolved against this,
  // so they pick up the right origin (and the base path on the GitHub Pages preview).
  metadataBase: new URL(site.url),
  title: {
    default: HOME_TITLE,
    template: `%s | ${TITLE_SUFFIX}`,
  },
  applicationName: site.shortName,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "health",
  // Only the production origin is indexable; previews stay out of search results.
  robots: isPreview
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
      },
  verification: {
    google: [...site.verification.google],
    other: { "facebook-domain-verification": site.verification.facebookDomain },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${geist.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide [data-reveal] elements until GSAP animates them. Without JS everything stays visible, and if
            the animation code hasn't started within 4s (a failed chunk, an error) the content is shown anyway. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');setTimeout(function(){d.classList.contains('motion-ok')||d.classList.add('motion-off')},4000)",
          }}
        />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-ink px-4 py-2 text-bone focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <AccordionMotion />
        <Header />
        <main id="main">{children}</main>
        <HiddenOn paths={["/book"]}>
          <Footer />
        </HiddenOn>
        <MobileBookBar />
        <JsonLd data={[orgSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
