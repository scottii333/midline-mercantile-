"use client";

import { usePathname } from "next/navigation";

import { LOCALE_LABEL, LOCALES, localeOf, switchLocale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = { label: string; className?: string; linkClassName?: string };

/**
 * EN | العربية. Each language links to the same page in that language; the current one is plain
 * text marked `aria-current`.
 *
 * Plain <a>, not next/link, on purpose: a language change swaps the root layout (`<html lang dir>`),
 * which the client router cannot do as a soft navigation. With next/link, Arabic → English got
 * stuck refetching in a loop. A full page load is correct here and also works without JavaScript.
 */
export function LanguageSwitcher({ label, className, linkClassName }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? "/";
  const current = localeOf(pathname);

  return (
    <nav aria-label={label} className={cn("flex items-center gap-2", className)}>
      {LOCALES.map((locale, index) => (
        <span key={locale} className="flex items-center gap-2">
          {index > 0 ? <span aria-hidden="true">|</span> : null}
          {locale === current ? (
            <span aria-current="true" lang={locale} className="font-medium">
              {LOCALE_LABEL[locale]}
            </span>
          ) : (
            <a
              href={switchLocale(pathname, locale)}

              // Keep the query and #section (e.g. a chosen enquiry type) in the other language.
              onClick={(event) => {
                const { search, hash } = window.location;
                event.currentTarget.href = `${switchLocale(pathname, locale)}${search}${hash}`;
              }}
              hrefLang={locale}
              lang={locale}
              className={cn(
                "inline-flex min-h-12 min-w-12 items-center justify-center hover:underline",
                linkClassName,
              )}
            >
              {LOCALE_LABEL[locale]}
            </a>
          )}
        </span>
      ))}
    </nav>
  );
}
