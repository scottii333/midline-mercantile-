import { ImageResponse } from "next/og";

import { SITE } from "@/lib/site-config";

export const alt = "Midline Mercantile: trucks, equipment and production lines";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card: ink background, amber midline, company name and what it supplies. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: SITE.colors.ink,
        color: SITE.colors.bone,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
      }}
    >
      <div style={{ width: 120, height: 10, background: SITE.colors.amber }} />
      <div style={{ fontSize: 108, fontWeight: 700, marginTop: 36 }}>{SITE.name}</div>
      <div style={{ fontSize: 40, marginTop: 20, opacity: 0.85 }}>
        Trucks, equipment and production lines
      </div>
    </div>,
    size,
  );
}
