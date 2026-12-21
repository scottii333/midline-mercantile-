/**
 * Languages of the site. English is the default and lives at the root ("/the-group"); every
 * other language has a path prefix ("/ar/the-group"). Pure, so proxy.ts can import it too.
 */
export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_DIR: Record<Locale, "ltr" | "rtl"> = { en: "ltr", ar: "rtl" };

/** Open Graph locale codes. */
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", ar: "ar_AE" };

/**
 * Languages search engines may index. TODO(confirm): add "ar" once a native speaker at Midline
 * has reviewed the Arabic pages; until then they carry noindex and no hreflang points at them.
 */
export const INDEXED_LOCALES: readonly Locale[] = ["en"];

/** How each language names itself, for the switcher. */
export const LOCALE_LABEL: Record<Locale, string> = { en: "EN", ar: "العربية" };

export function isLocale(value: string | null | undefined): value is Locale {
  return LOCALES.some((locale) => locale === value);
}

/**
 * The language a URL path is in, from its first segment. "/en/..." counts too: it is the
 * internal path of an English page (proxy.ts rewrites to it), seen while rendering.
 */
export function localeOf(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return isLocale(first) ? first : DEFAULT_LOCALE;
}

/** The path without its language prefix: "/ar/the-group" or "/en/the-group" to "/the-group". */
export function stripLocale(pathname: string): string {
  const first = pathname.split("/")[1];
  if (!isLocale(first)) return pathname;
  const rest = pathname.slice(first.length + 1);
  return rest === "" ? "/" : rest;
}

/**
 * A site href in a language: "/the-group" to "/ar/the-group". Query strings and #hashes are kept;
 * external links, mailto:, tel: and pure #anchors pass through unchanged.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE || !href.startsWith("/")) return href;
  const [, path = "", suffix = ""] = /^([^?#]*)(.*)$/.exec(href) ?? [];
  return `/${locale}${path === "/" ? "" : path}${suffix}`;
}

/** The same page in another language, for the switcher and hreflang. */
export function switchLocale(pathname: string, target: Locale): string {
  return localizeHref(stripLocale(pathname), target);
}
