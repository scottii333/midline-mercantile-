import { ImageResponse } from "next/og";

import { SITE } from "@/lib/site-config";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
      <div style={{ width: "100%", height: 40, background: SITE.colors.amber }} />
    </div>,
    size,
  );
}
