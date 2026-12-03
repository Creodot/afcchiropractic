/* eslint-disable @next/next/no-img-element -- next/og renders plain <img>; next/image does not apply here. */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";
import { locations } from "./locations";
import { services } from "./services";

/* Social cards (Open Graph) drawn at build time with next/og. Designs: dark brand card for the site
 * default, light card with a photo for clinic, service, condition and blog pages. */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const C = { ink: "#0c0c0d", soft: "#46464b", grey: "#b4b4b9", red: "#d7262e", redOnInk: "#e8434a", redDeep: "#a8161d", redSoft: "#f6dcd8", line: "#ebebea" };

const file = (p: string) => readFile(join(process.cwd(), p));
const dataUri = async (p: string, type: string) => `data:${type};base64,${(await file(p)).toString("base64")}`;
/** A file from /public as a data URI, e.g. "/photos/clinics/mesa.jpg". */
const publicImage = (src: string) => dataUri(join("public", src), src.endsWith(".svg") ? "image/svg+xml" : "image/jpeg");

const DEFAULT_PHOTOS = ["/photos/chiro-adjustment.jpg", "/photos/rehab-exercise.jpg", "/photos/team-candid.jpg"];

// Everything is read once when the module loads, so the cards stay prerenderable (no file reads per request).
const photoPaths = [...new Set([...DEFAULT_PHOTOS, ...locations.map((l) => l.image), ...services.map((s) => s.image)])];
const [regular, medium, mark, markLight, photoUris] = await Promise.all([
  file("src/assets/og/Geist-Regular.ttf"),
  file("src/assets/og/Geist-Medium.ttf"),
  publicImage("/brand/afc-mark.svg"),
  dataUri("src/assets/og/afc-mark-light.svg", "image/svg+xml"),
  Promise.all(photoPaths.map(publicImage)),
]);
const photos = new Map(photoPaths.map((p, i) => [p, photoUris[i]]));
/** A clinic or service photo as a data URI; the default adjustment photo for anything not preloaded. */
const photoUri = (src: string) => photos.get(src) ?? photoUris[0];

const render = (node: ReactNode) =>
  new ImageResponse(<div style={{ display: "flex", width: "100%", height: "100%", fontFamily: "Geist" }}>{node}</div>, {
    ...ogSize,
    fonts: [
      { name: "Geist", data: regular, weight: 400, style: "normal" },
      { name: "Geist", data: medium, weight: 500, style: "normal" },
    ],
  });

/** Headline that wraps word by word, so a coloured run can sit inline with the rest. */
function Headline({ parts, size }: { parts: { text: string; color: string }[]; size: number }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", fontSize: size, fontWeight: 500, letterSpacing: "-0.045em", lineHeight: 1.02 }}>
      {parts.flatMap((p, i) =>
        p.text.split(" ").map((w, j) => (
          <span key={`${i}-${j}`} style={{ color: p.color, marginRight: "0.24em" }}>
            {w}
          </span>
        )),
      )}
    </div>
  );
}

/** Logo mark with the practice name beside it, as in the site header. */
function Lockup({ dark = false }: { dark?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <img src={dark ? markLight : mark} width={181} height={66} alt="" />
      <div style={{ display: "flex", flexDirection: "column", fontSize: 19, lineHeight: 1.25, paddingLeft: 14, borderLeft: `1px solid ${dark ? "rgba(255,255,255,0.18)" : C.line}` }}>
        <span style={{ fontWeight: 500 }}>AFC Physical Medicine</span>
        <span style={{ color: dark ? C.grey : C.soft }}>&amp; Chiropractic Centers</span>
      </div>
    </div>
  );
}

const Dot = ({ color }: { color: string }) => <div style={{ width: 6, height: 6, borderRadius: 99, background: color }} />;

const Photo = ({ src }: { src: string }) => (
  <div style={{ display: "flex", flex: 1 }}>
    <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 22 }} />
  </div>
);

/** Site-wide default: dark card with the brand line and three clinic photos. */
export function defaultOgImage() {
  const [a, b, c] = DEFAULT_PHOTOS.map(photoUri);
  return render(
    <div style={{ display: "flex", width: "100%", height: "100%", background: C.ink, color: "#fff", gap: 48, padding: "56px 56px 56px 72px" }}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between" }}>
        <Lockup dark />
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <Headline size={72} parts={[{ text: "All-in-one care to end", color: "#fff" }, { text: "your chronic pain.", color: C.redOnInk }]} />
          <div style={{ display: "flex", fontSize: 24, lineHeight: 1.4, color: C.grey, maxWidth: 520 }}>Chiropractic, physical medicine and rehab at 9 Phoenix-area clinics.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 20, color: C.grey }}>
          <span style={{ color: "#fff", fontWeight: 500 }}>afcchiropractic.com</span>
          <Dot color={C.redOnInk} />
          <span>Most insurance accepted</span>
        </div>
      </div>
      <div style={{ display: "flex", width: 380, gap: 12 }}>
        <Photo src={a} />
        <div style={{ display: "flex", flex: 1, flexDirection: "column", gap: 12 }}>
          <Photo src={b} />
          <Photo src={c} />
        </div>
      </div>
    </div>,
  );
}

const Pill = ({ children }: { children: ReactNode }) => (
  <div style={{ display: "flex", fontSize: 18, fontWeight: 500, color: C.redDeep, background: C.redSoft, borderRadius: 99, padding: "8px 16px" }}>{children}</div>
);

type FooterItem = { text: string; strong?: boolean };

/** Light card: logo, a label, a big headline and a footer line on the left; a photo on the right (if given). */
function lightCard({ label, title, sub, footer, photo }: { label: ReactNode; title: ReactNode; sub?: string; footer: FooterItem[]; photo?: string }) {
  const img = photo && photoUri(photo);
  return render(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "linear-gradient(180deg, #ffffff 0%, #f5f5f4 100%)", color: C.ink, gap: 56, padding: img ? "56px 56px 56px 72px" : "56px 72px" }}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Lockup />
          {!img && label}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
          {img && label}
          {title}
          {sub && <div style={{ display: "flex", fontSize: 24, lineHeight: 1.4, color: C.soft, maxWidth: 580 }}>{sub}</div>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 21, color: C.soft, paddingTop: 22, borderTop: `1px solid ${C.line}` }}>
          {footer.flatMap((f, i) => [
            ...(i ? [<Dot key={`d${i}`} color={C.red} />] : []),
            <span key={i} style={f.strong ? { color: C.ink, fontWeight: 500 } : {}}>
              {f.text}
            </span>,
          ])}
        </div>
      </div>
      {img && (
        <div style={{ display: "flex", width: 400, borderRadius: 28, overflow: "hidden", border: `1px solid ${C.line}` }}>
          <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      )}
    </div>,
  );
}

const siteFooter = (note: string): FooterItem[] => [{ text: "afcchiropractic.com", strong: true }, { text: note }];

export function clinicOgImage({ name, place, street, locality, phone, image }: { name: string; place: string; street: string; locality: string; phone: string; image: string }) {
  return lightCard({
    label: <Pill>AFC {name}</Pill>,
    title: <Headline size={place.length > 12 ? 70 : 84} parts={[{ text: "Chiropractor in", color: C.ink }, { text: `${place}, AZ`, color: C.red }]} />,
    footer: [{ text: `${street}, ${locality}` }, { text: phone, strong: true }],
    photo: image,
  });
}

const Eyebrow = ({ children }: { children: string }) => (
  <div style={{ display: "flex", fontSize: 16, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: C.red }}>{children}</div>
);

/** Service and condition pages. */
export function topicOgImage({ eyebrow, name, sub, image }: { eyebrow: string; name: string; sub: string; image: string }) {
  return lightCard({
    label: <Eyebrow>{eyebrow}</Eyebrow>,
    title: <Headline size={name.length > 18 ? 72 : 88} parts={[{ text: name, color: C.ink }]} />,
    sub,
    footer: siteFooter("9 Valley clinics"),
    photo: image,
  });
}

/** Blog posts: no photo, the title set large. */
export function postOgImage({ title, note }: { title: string; note: string }) {
  return lightCard({
    label: <Pill>AFC Blog</Pill>,
    title: <Headline size={title.length > 100 ? 56 : title.length > 60 ? 64 : 76} parts={[{ text: title, color: C.ink }]} />,
    footer: siteFooter(note),
  });
}
