import type { MetadataRoute } from "next";

import { HOME_META } from "@/content/home";
import { SITE } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: HOME_META.en.description,
    start_url: "/",
    display: "standalone",
    background_color: SITE.colors.ink,
    theme_color: SITE.colors.ink,
    icons: [
      { src: SITE.logoPng.small, sizes: "192x192", type: "image/png" },
      { src: SITE.logoPng.large, sizes: "512x512", type: "image/png" },
    ],
  };
}
