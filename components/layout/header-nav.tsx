"use client";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SiteLogo } from "@/components/layout/site-logo";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import type { NavLink } from "@/content/ui";
import { useActiveSection } from "@/hooks/use-active-section";
import type { BrandLines } from "@/lib/brand";

type HeaderNavProps = {
  lines: BrandLines;
  homeLabel: string;
  navLabel: string;
  links: readonly NavLink[];
  quote: string;
  openMenu: string;
  closeMenu: string;
  languageLabel: string;
};

const DESKTOP_LINK =
  "inline-flex min-h-11 items-center rounded-chip px-3.5 text-nav text-ink/75 transition-colors hover:bg-mist hover:text-signal-deep aria-[current=true]:bg-mist aria-[current=true]:text-ink";

/**
 * Header bar. Desktop: anchor links in the true centre, with the current section in a pill, and
 * equal columns on each side. Small screens: the logo and the menu button (see MobileMenu).
 */
export function HeaderNav({
  lines,
  homeLabel,
  navLabel,
  links,
  quote,
  openMenu,
  closeMenu,
  languageLabel,
}: HeaderNavProps) {
  const activeId = useActiveSection(["top", ...links.map((link) => link.id), "contact"]);

  return (
    <div className="flex h-16 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <SiteLogo homeLabel={homeLabel} lines={lines} />

      <nav aria-label={navLabel} className="hidden items-center lg:flex">
        {links.map((link) => (
          <Link
            key={link.id}
            href={`/#${link.id}`}
            aria-current={activeId === link.id ? "true" : undefined}
            className={DESKTOP_LINK}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="hidden items-center justify-end gap-5 lg:flex">
        <LanguageSwitcher label={languageLabel} className="text-nav text-ink/75" />
        <Link href="/#contact" className={buttonVariants({ variant: "brand" })}>
          {quote}
          <ArrowIcon />
        </Link>
      </div>

      <MobileMenu
        lines={lines}
        homeLabel={homeLabel}
        navLabel={navLabel}
        links={links}
        activeId={activeId}
        quote={quote}
        openMenu={openMenu}
        closeMenu={closeMenu}
        languageLabel={languageLabel}
      />
    </div>
  );
}
