import type { NextConfig } from "next";

import { PHOTO_SIZES_PATH, PHOTO_WIDTHS } from "./lib/image-widths";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // The quote form is a few KB of text. Anything bigger is not a real visitor.
    serverActions: { bodySizeLimit: "100kb" },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: `${PHOTO_SIZES_PATH}/:path*`,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  images: {
    // Photos are saved at these widths by `npm run images`; Vercel's image optimizer is not used.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: PHOTO_WIDTHS.slice(0, 1),
    deviceSizes: PHOTO_WIDTHS.slice(1),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
