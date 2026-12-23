"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";

import { HEADER_EDGE } from "@/components/layout/header-edge";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { SiteLogo } from "@/components/layout/site-logo";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import type { NavLink } from "@/content/ui";
import type { BrandLines } from "@/lib/brand";
import { useActiveSection } from "@/hooks/use-active-section";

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

/** Menu items slide up one after another when the dialog opens (delay is set by `--i`). */
const MENU_STAGGER =
  "translate-y-4 opacity-0 transition-[opacity,translate,color] duration-500 ease-out group-open:translate-y-0 group-open:opacity-100 group-open:delay-[calc(120ms+var(--i)*60ms)] starting:group-open:translate-y-4 starting:group-open:opacity-0";

const DESKTOP_LINK =
  "inline-flex min-h-11 items-center rounded-chip px-3.5 text-nav text-ink/75 transition-colors hover:bg-mist hover:text-signal-deep aria-[current=true]:bg-mist aria-[current=true]:text-ink";

/**
 * Header bar. Desktop: anchor links with the current section in a pill. Mobile: a native
 * <dialog> menu (focus is trapped, Esc closes and focus returns to the button, all built in).
 * The menu fades and slides in with its links staggered, using CSS only; reduced motion turns it off.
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
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const activeId = useActiveSection(["top", ...links.map((link) => link.id), "contact"]);

  function handleOpen() {
    dialog.current?.showModal();
    setIsOpen(true);
  }

  function handleClose() {
    dialog.current?.close();
  }

  return (
    <div className="flex h-16 items-center justify-between gap-4">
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

      <div className="hidden items-center gap-5 lg:flex">
        <LanguageSwitcher label={languageLabel} className="text-nav text-ink/75" />
        <Link href="/#contact" className={buttonVariants({ variant: "brand" })}>
          {quote}
          <ArrowIcon />
        </Link>
      </div>

      <button
        type="button"
        onClick={handleOpen}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={openMenu}
        className="inline-grid size-12 place-items-center text-ink lg:hidden"
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>

      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label={navLabel}
        onClose={() => setIsOpen(false)}
        className="group fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none -translate-y-4 bg-paper p-0 text-ink opacity-0 transition-[opacity,translate,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-transparent open:translate-y-0 open:opacity-100 starting:open:-translate-y-4 starting:open:opacity-0"
      >
        <span aria-hidden="true" className={`absolute inset-x-0 top-16 h-0.5 ${HEADER_EDGE}`} />
        <div className="flex h-full flex-col px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            <SiteLogo homeLabel={homeLabel} lines={lines} onNavigate={handleClose} />
            <button
              type="button"
              onClick={handleClose}
              aria-label={closeMenu}
              className="inline-grid size-12 place-items-center text-ink"
            >
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>
          <nav aria-label={navLabel} className="mt-8 flex flex-col">
            {links.map((link, index) => (
              <Link
                key={link.id}
                href={`/#${link.id}`}
                onClick={handleClose}
                style={{ "--i": index } as CSSProperties}
                className={`${MENU_STAGGER} flex min-h-16 items-center border-b border-sand text-title font-semibold text-ink hover:text-signal-deep`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div
            style={{ "--i": links.length } as CSSProperties}
            className={`${MENU_STAGGER} mt-auto flex flex-col gap-6 pb-8`}
          >
            <Link
              href="/#contact"
              onClick={handleClose}
              className={buttonVariants({ variant: "brand", size: "lg" })}
            >
              {quote}
              <ArrowIcon />
            </Link>
            <LanguageSwitcher label={languageLabel} className="text-nav text-ink/75" />
          </div>
        </div>
      </dialog>
    </div>
  );
}
