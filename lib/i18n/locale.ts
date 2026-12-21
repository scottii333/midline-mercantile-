import { lang } from "next/root-params";

import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n/config";

/** The current page's language, from the `[lang]` root segment. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return isLocale(value) ? value : DEFAULT_LOCALE;
}
