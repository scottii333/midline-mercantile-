import Image from "next/image";
import { Suspense } from "react";

import { CurrentYear } from "@/components/layout/current-year";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { COMPANY } from "@/content/company";
import { UI } from "@/content/ui";
import { getLocale } from "@/lib/i18n/locale";
import { SITE } from "@/lib/site-config";

const LINK = "inline-flex min-h-12 items-center text-nav text-bone/80 hover:text-signal";

export async function SiteFooter() {
  const locale = await getLocale();
  const ui = UI[locale];
  const name = COMPANY.name[locale];
  const legalName = COMPANY.legalName[locale];
  return (
    <footer className="bg-night text-bone">
      <Container className="py-16 lg:py-24">
        <Image src={SITE.logo} alt="" width={96} height={96} className="mb-10 size-24" />
        <p className="text-figure font-semibold break-words text-bone" aria-hidden="true">
          {name}
        </p>
        <div className="mt-12 flex flex-col gap-8 border-t border-line-dark pt-8 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label={ui.footerNavLabel} className="flex flex-wrap gap-x-6">
            {ui.nav.map((link) => (
              <Link key={link.id} href={`/#${link.id}`} className={LINK}>
                {link.label}
              </Link>
            ))}
            <Link href="/privacy" className={LINK}>
              {ui.privacy}
            </Link>
          </nav>
          <LanguageSwitcher label={ui.footerLanguageLabel} className="text-nav text-bone/80" />
        </div>
        <p className="mt-8 text-base text-bone/70">
          ©{" "}
          <Suspense fallback={null}>
            <CurrentYear />
          </Suspense>{" "}
          {legalName}. {ui.rights}
        </p>
      </Container>
    </footer>
  );
}
