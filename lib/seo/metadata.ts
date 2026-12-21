import type { Metadata } from "next";

import { INDEXED_LOCALES, OG_LOCALE, localizeHref, type Locale } from "@/lib/i18n/config";
import { SITE } from "@/lib/site-config";

/** The share card from `app/opengraph-image.tsx`. A page's `openGraph` replaces the layout's, so each names it. */
export const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: SITE.name,
} as const;

/**
 * Canonical and hreflang for a page in a language. Each language version is its own canonical;
 * hreflang lists the indexed languages only, with English as x-default.
 */
export function localeAlternates(
  path: string,
  locale: Locale,
): NonNullable<Metadata["alternates"]> {
  const languages = Object.fromEntries(
    INDEXED_LOCALES.map((code) => [code, localizeHref(path, code)]),
  );
  return {
    canonical: localizeHref(path, locale),
    ...(INDEXED_LOCALES.length > 1
      ? { languages: { ...languages, "x-default": localizeHref(path, "en") } }
      : {}),
  };
}

/** noindex for a language not yet open to search. */
export function robotsFor(locale: Locale): Metadata["robots"] {
  return INDEXED_LOCALES.includes(locale) ? undefined : { index: false, follow: true };
}

/**
 * Open Graph for a page. A page's `openGraph` replaces the layout's, so every page that sets its
 * own title uses this. The share image comes from `app/opengraph-image.tsx`.
 */
export function openGraphFor(
  text: { title: string; description: string },
  path: string,
  locale: Locale,
): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    siteName: SITE.name,
    locale: OG_LOCALE[locale],
    title: text.title,
    description: text.description,
    url: localizeHref(path, locale),
    images: [SHARE_IMAGE],
  };
}

/** Next metadata for a page in a language: title, description, canonical, hreflang, robots. */
export function pageMetadata(
  text: { title: string; description: string },
  path: string,
  locale: Locale,
): Metadata {
  const robots = robotsFor(locale);
  return {
    title: text.title,
    description: text.description,
    alternates: localeAlternates(path, locale),
    openGraph: openGraphFor(text, path, locale),
    ...(robots ? { robots } : {}),
  };
}
