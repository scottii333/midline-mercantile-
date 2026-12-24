import { HEADER_EDGE } from "@/components/layout/header-edge";
import { HeaderNav } from "@/components/layout/header-nav";
import { COMPANY } from "@/content/company";
import { UI } from "@/content/ui";
import { brandLines } from "@/lib/brand";
import { getLocale } from "@/lib/i18n/locale";

/** Fixed bar over the first (dark) section, opaque enough to read on any photo. Its edge shows how far down the page you are. */
export async function SiteHeader() {
  const locale = await getLocale();
  const ui = UI[locale];
  const name = COMPANY.name[locale];
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-paper/95 text-ink backdrop-blur-md">
      <div className="mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8">
        <HeaderNav
          lines={brandLines(name, COMPANY.legalName[locale])}
          homeLabel={ui.home}
          navLabel={ui.navLabel}
          links={ui.nav}
          quote={ui.quote}
          openMenu={ui.openMenu}
          closeMenu={ui.closeMenu}
          languageLabel={ui.languageLabel}
        />
      </div>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-silver" />
      <span
        aria-hidden="true"
        className={`scroll-edge absolute inset-x-0 bottom-0 h-0.5 ${HEADER_EDGE}`}
      />
    </header>
  );
}
