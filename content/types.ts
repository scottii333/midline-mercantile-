import type { Locale } from "@/lib/i18n/config";

/** A value written once per language. */
export type Localized<T> = Record<Locale, T>;
