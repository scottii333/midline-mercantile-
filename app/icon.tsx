import { ImageResponse } from "next/og";

import { SITE } from "@/lib/site-config";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The brand mark: an ink square with an amber bar through its middle. */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: SITE.colors.ink,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div style={{ width: "100%", height: 14, background: SITE.colors.amber }} />
    </div>,
    size,
  );
}
