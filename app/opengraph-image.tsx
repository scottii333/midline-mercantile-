import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { SITE } from "@/lib/site-config";

export const alt = "Midline Mercantile: trucks, equipment and production lines";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LOGO_SIZE = 440;

/** Read once when the module loads, so the card stays static instead of reading disk per request. */
const LOGO_SRC = `data:image/png;base64,${(
  await readFile(join(process.cwd(), "public", SITE.logoPng.large))
).toString("base64")}`;

/** Share card: navy background, the logo on the right, company name and what it supplies. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: SITE.colors.ink,
        color: SITE.colors.bone,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 80,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 560 }}>
        <div style={{ width: 120, height: 10, background: SITE.colors.signal }} />
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 36, lineHeight: 1.02 }}>
          {SITE.name}
        </div>
        <div style={{ fontSize: 36, marginTop: 24, opacity: 0.85 }}>
          Trucks, equipment and production lines
        </div>
      </div>
      <img src={LOGO_SRC} width={LOGO_SIZE} height={LOGO_SIZE} alt="" />
    </div>,
    size,
  );
}
