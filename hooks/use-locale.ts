"use client";

import { usePathname } from "next/navigation";

import { localeOf, type Locale } from "@/lib/i18n/config";

/** The current page's language, from the URL. For Client Components; Server Components use `getLocale`. */
export function useLocale(): Locale {
  return localeOf(usePathname() ?? "/");
}
