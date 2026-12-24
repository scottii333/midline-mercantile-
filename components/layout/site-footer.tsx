import { Suspense } from "react";

import { CurrentYear } from "@/components/layout/current-year";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { COMPANY } from "@/content/company";
import { UI } from "@/content/ui";
import { getLocale } from "@/lib/i18n/locale";

const LINK =
  "inline-flex min-h-11 min-w-11 items-center text-nav text-bone/85 underline-offset-8 transition-colors hover:text-bone hover:underline";

/** A rounded sheet that rises from the contact gradient: the name across the full width, the midline, then links. */
export async function SiteFooter() {
  const locale = await getLocale();
  const ui = UI[locale];
  const name = COMPANY.name[locale];
  const legalName = COMPANY.legalName[locale];
  return (
    <footer className="on-dark bg-tide text-bone">
      <div className="shape-sharp rounded-t-band bg-night">
        <Container className="py-16 lg:py-24">
          <p aria-hidden="true" className="wordmark font-semibold text-bone">
            <span>{name}</span>
          </p>
          <div
            aria-hidden="true"
            className="relative mt-6 h-0.5 overflow-hidden bg-line-dark lg:mt-8"
          >
            <span className="absolute inset-0 motion-reduce:hidden rtl:-scale-x-100">
              <span className="absolute inset-y-0 w-1/4 animate-rule-pulse bg-linear-to-r from-transparent via-signal to-transparent" />
            </span>
          </div>
          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label={ui.footerNavLabel} className="flex flex-wrap gap-x-8 gap-y-1">
              {ui.nav.map((link) => (
                <Link key={link.id} href={`/#${link.id}`} className={LINK}>
                  {link.label}
                </Link>
              ))}
              <Link href="/privacy" className={LINK}>
                {ui.privacy}
              </Link>
              <a
                href={COMPANY.group.url}
                target="_blank"
                rel="noopener"
                className={`${LINK} gap-2`}
              >
                <span>
                  {COMPANY.group.name[locale]}
                  <span className="sr-only"> ({ui.newTab})</span>
                </span>
                <ArrowIcon />
              </a>
            </nav>
            <LanguageSwitcher label={ui.footerLanguageLabel} className="text-nav text-bone/85" />
          </div>
          <div className="mt-8 flex items-center justify-between gap-6">
            <p className="text-base text-bone/75">
              ©{" "}
              <Suspense fallback={null}>
                <CurrentYear />
              </Suspense>{" "}
              {legalName}. {ui.rights}
            </p>
            <Link
              href="/#top"
              aria-label={ui.home}
              className="inline-grid size-12 shrink-0 place-items-center rounded-button border border-line-dark transition-colors hover:border-signal-soft hover:bg-deep"
            >
              <ArrowIcon direction="up" />
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
