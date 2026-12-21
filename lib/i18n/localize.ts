import type { Locale } from "@/lib/i18n/config";

/**
 * A content item in a language: English as written, Arabic with its `ar` fields laid over it.
 * Fields left out of `ar` (ids, numbers, URLs, brand names) stay as in English. Use the result
 * for display only; keep matching on ids and English keys.
 */
export function inLocale<T extends { ar: object }>(item: T, locale: Locale): Omit<T, "ar"> {
  const { ar, ...base } = item;
  return locale === "ar" ? { ...base, ...ar } : base;
}
