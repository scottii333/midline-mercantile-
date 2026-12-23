import Image from "next/image";
import { Suspense } from "react";

import { CurrentYear } from "@/components/layout/current-year";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { COMPANY } from "@/content/company";
import { UI } from "@/content/ui";
import { getLocale } from "@/lib/i18n/locale";
import { SITE } from "@/lib/site-config";

const LINK =
  "inline-flex min-h-11 items-center rounded-chip border border-line-dark px-4 text-nav text-bone/85 transition-colors hover:border-signal-soft hover:bg-deep hover:text-bone";

/** A rounded sheet of square parts that rises from the contact gradient, then a midline rule with nodes under a soft wordmark. */
export async function SiteFooter() {
  const locale = await getLocale();
  const ui = UI[locale];
  const name = COMPANY.name[locale];
  const legalName = COMPANY.legalName[locale];
  return (
    <footer className="on-dark bg-tide text-bone">
      <div className="shape-sharp rounded-t-band bg-night">
        <Container className="py-16 lg:py-24">
          <div className="flex items-end justify-between gap-6">
            <Image src={SITE.logo} alt="" width={96} height={96} className="size-24" />
            <Link
              href="/#top"
              aria-label={ui.home}
              className="inline-grid size-12 place-items-center rounded-button border border-line-dark transition-colors hover:border-signal-soft hover:bg-deep"
            >
              <ArrowIcon direction="up" />
            </Link>
          </div>
          <p
            className="mt-10 bg-linear-to-b from-bone to-steel/60 bg-clip-text text-figure font-semibold break-words text-transparent"
            aria-hidden="true"
          >
            {name}
          </p>
          <div aria-hidden="true" className="relative mt-10 h-3">
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-linear-to-r from-signal to-transparent" />
            <span className="absolute start-0 top-0 size-3 rounded-full bg-signal" />
            <span className="absolute start-1/3 top-0 size-3 rounded-full bg-signal/70" />
            <span className="absolute start-2/3 top-0 size-3 rounded-full bg-signal/40" />
            <span className="absolute inset-x-0 top-0 h-3 overflow-hidden motion-reduce:hidden rtl:-scale-x-100">
              <span className="absolute top-0 h-3 w-1/4 animate-rule-pulse bg-linear-to-r from-transparent via-signal-soft to-transparent" />
            </span>
          </div>
          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label={ui.footerNavLabel} className="flex flex-wrap gap-3">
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
                className={`${LINK} gap-3`}
              >
                <span>
                  {COMPANY.group.name[locale]}
                  <span className="sr-only"> ({ui.newTab})</span>
                </span>
                <ArrowIcon />
              </a>
            </nav>
            <div className="flex flex-wrap items-center gap-6">
              <LanguageSwitcher label={ui.footerLanguageLabel} className="text-nav text-bone/85" />
            </div>
          </div>
          <p className="mt-8 text-base text-bone/75">
            ©{" "}
            <Suspense fallback={null}>
              <CurrentYear />
            </Suspense>{" "}
            {legalName}. {ui.rights}
          </p>
        </Container>
      </div>
    </footer>
  );
}
