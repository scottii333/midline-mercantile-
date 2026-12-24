"use client";

import { useRef, useState, type CSSProperties, type MouseEvent } from "react";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MenuBars } from "@/components/layout/menu-bars";
import { SiteLogo } from "@/components/layout/site-logo";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import type { NavLink } from "@/content/ui";
import type { BrandLines } from "@/lib/brand";

type MobileMenuProps = {
  lines: BrandLines;
  homeLabel: string;
  navLabel: string;
  links: readonly NavLink[];
  activeId?: string;
  quote: string;
  openMenu: string;
  closeMenu: string;
  languageLabel: string;
};

/** The panel drops from under the header like a shutter: solid from the first frame, never see-through. */
const PANEL =
  "on-dark absolute inset-x-0 top-16 bottom-0 overflow-y-auto overscroll-contain bg-night text-bone transition-[clip-path] duration-300 ease-power3-out [clip-path:inset(0_0_100%_0)] group-open:duration-500 group-open:[clip-path:inset(0)] starting:group-open:[clip-path:inset(0_0_100%_0)]";

/** Each label rises out of its own row, one after another (`--i`), once the panel has passed it. On closing they stay still until the panel has covered them. */
const LABEL =
  "block translate-y-full transition-[translate] delay-300 duration-0 ease-power3-out group-open:translate-y-0 group-open:delay-0 group-open:duration-500 motion-safe:group-open:delay-[calc(100ms+var(--i)*45ms)] starting:group-open:translate-y-full";

/**
 * Menu for small screens, in a native <dialog> (focus is trapped, Esc closes, focus returns). The
 * dialog is clear over the header, so the real header and its icon stay put while the panel moves;
 * the dialog only lays its own invisible close button and logo link over them.
 */
export function MobileMenu({
  lines,
  homeLabel,
  navLabel,
  links,
  activeId,
  quote,
  openMenu,
  closeMenu,
  languageLabel,
}: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function handleOpen(event: MouseEvent) {
    dialog.current?.showModal();
    // A key press has no click count: only then does the focus need a visible ring.
    const focusOptions: FocusOptions & { focusVisible: boolean } = {
      focusVisible: event.detail === 0,
    };
    closeButton.current?.focus(focusOptions);
    setIsOpen(true);
  }

  function handleClose() {
    dialog.current?.close();
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={handleOpen}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={openMenu}
        className="-me-3 inline-grid size-12 place-items-center rounded-chip text-ink focus-visible:-outline-offset-2"
      >
        <MenuBars isOpen={isOpen} />
      </button>

      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label={navLabel}
        onClose={() => setIsOpen(false)}
        className="group fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none overflow-hidden bg-transparent p-0 transition-[display,overlay] transition-discrete duration-300 backdrop:bg-transparent"
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="opacity-0 focus-within:opacity-100">
            <SiteLogo homeLabel={homeLabel} lines={lines} onNavigate={handleClose} />
          </div>
          <button
            ref={closeButton}
            type="button"
            onClick={handleClose}
            aria-label={closeMenu}
            className="-me-3 size-12 rounded-chip focus-visible:-outline-offset-2"
          />
        </div>
        <div className={PANEL}>
          <div className="flex min-h-full flex-col px-4 pt-6 pb-8 sm:px-6">
            <nav aria-label={navLabel}>
              {links.map((link, index) => (
                <Link
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={handleClose}
                  aria-current={activeId === link.id ? "true" : undefined}
                  style={{ "--i": index } as CSSProperties}
                  className="flex items-center justify-between gap-6 border-b border-line-dark py-3 text-bone transition-colors hover:text-signal-soft aria-[current=true]:text-signal-soft"
                >
                  <span className="overflow-hidden">
                    <span className={`${LABEL} text-headline leading-snug font-semibold`}>
                      {link.label}
                    </span>
                  </span>
                  <ArrowIcon className="size-5" />
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-5 pt-10">
              <Link
                href="/#contact"
                onClick={handleClose}
                className={buttonVariants({ variant: "signal", size: "lg" })}
              >
                {quote}
                <ArrowIcon />
              </Link>
              <LanguageSwitcher label={languageLabel} className="text-nav text-bone/85" />
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
