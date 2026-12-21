import { HeaderNav } from "@/components/layout/header-nav";
import { COMPANY } from "@/content/company";
import { UI } from "@/content/ui";
import { getLocale } from "@/lib/i18n/locale";

/** Fixed bar over the first (dark) section. Text only, so it reads on any photo behind it. */
export async function SiteHeader() {
  const locale = await getLocale();
  const ui = UI[locale];
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line-dark bg-ink/85 backdrop-blur-md">
      <div className="mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8">
        <HeaderNav
          name={COMPANY.name[locale]}
          homeLabel={ui.home}
          navLabel={ui.navLabel}
          links={ui.nav}
          quote={ui.quote}
          openMenu={ui.openMenu}
          closeMenu={ui.closeMenu}
          languageLabel={ui.languageLabel}
        />
      </div>
    </header>
  );
}
