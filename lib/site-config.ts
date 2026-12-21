/** Site-wide constants. Company copy lives in `content/`. */
export const SITE = {
  name: "Midline Mercantile",
  url: "https://midlinemercantile.com",
  /** When the page content last changed; the sitemap reports it. */
  contentUpdated: "2026-12-21",
  /** Brand colours used outside CSS (theme-color, manifest, share card). Keep in sync with globals.css. */
  colors: { ink: "#0b1620", amber: "#e8a317", bone: "#f3f0e8" },
} as const;
