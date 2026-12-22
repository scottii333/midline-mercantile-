/** Site-wide constants. Company copy lives in `content/`. */
export const SITE = {
  name: "Midline Mercantile",
  url: "https://midlinemercantile.com",
  /** When the page content last changed; the sitemap reports it. */
  contentUpdated: "2026-12-21",
  /** Brand colours used outside CSS (theme-color, manifest, share card). Keep in sync with globals.css. */
  colors: { ink: "#08122e", signal: "#1ea0f0", bone: "#eef2f6" },
  /** The round logo, as a web path. Also used for the manifest and structured data. */
  logo: "/images/logo.webp",
  /** PNG versions of the logo for places that cannot show WebP: share card, manifest, structured data. */
  logoPng: { small: "/images/icon-192.png", large: "/images/icon-512.png" },
} as const;
