import type { MetadataRoute } from "next";

import { INDEXED_LOCALES, localizeHref } from "@/lib/i18n/config";
import { SITE } from "@/lib/site-config";

const PAGES = [
  { path: "/", priority: 1 },
  { path: "/privacy", priority: 0.3 },
] as const;

const absolute = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

/** Every indexable page in every language open to search, each listing its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const isMultilingual = INDEXED_LOCALES.length > 1;
  return INDEXED_LOCALES.flatMap((locale) =>
    PAGES.map((page) => ({
      url: absolute(localizeHref(page.path, locale)),
      lastModified: SITE.contentUpdated,
      changeFrequency: "monthly" as const,
      priority: page.priority,
      ...(isMultilingual
        ? {
            alternates: {
              languages: Object.fromEntries(
                INDEXED_LOCALES.map((code) => [code, absolute(localizeHref(page.path, code))]),
              ),
            },
          }
        : {}),
    })),
  );
}
