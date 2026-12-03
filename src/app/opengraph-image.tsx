import { ImageResponse } from "next/og";

export const alt = "AFC Physical Medicine & Chiropractic Centers — 9 Phoenix-area clinics";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4efe7",
          padding: 72,
          fontFamily: "sans-serif",
          color: "#121416",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#d7262e",
              color: "white",
              fontSize: 26,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            AFC
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 26 }}>
            <span style={{ fontWeight: 600 }}>AFC Physical Medicine</span>
            <span style={{ color: "#6c6862" }}>& Chiropractic Centers</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1, maxWidth: 1000 }}>
          All-in-one care to end your chronic pain.
        </div>
        <div style={{ display: "flex", gap: 36, fontSize: 26, color: "#3a3d40" }}>
          <span>9 Valley clinics</span>
          <span style={{ color: "#d7262e" }}>•</span>
          <span>Since 1990</span>
          <span style={{ color: "#d7262e" }}>•</span>
          <span>Most insurance accepted</span>
        </div>
      </div>
    ),
    size,
  );
}
