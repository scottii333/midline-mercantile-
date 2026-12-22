"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";

import { HEADER_EDGE } from "@/components/layout/header-edge";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { SiteLogo } from "@/components/layout/site-logo";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import type { NavLink } from "@/content/ui";
import type { BrandLines } from "@/lib/brand";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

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
  "relative inline-flex min-h-12 items-center px-3 text-nav text-ink/75 transition-colors hover:text-signal-deep aria-[current=true]:text-ink";

/**
 * Header bar. Desktop: anchor links with the current section underlined in blue. Mobile: a native
 * <dialog> menu (focus is trapped, Esc closes and focus returns to the button, all built in).
 * The header never animates.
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
            className={cn(
              DESKTOP_LINK,
              "after:absolute after:inset-x-3 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-signal-deep after:transition-transform after:duration-300 aria-[current=true]:after:scale-x-100 motion-reduce:after:transition-none",
            )}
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
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none bg-paper p-0 text-ink backdrop:bg-transparent [&_:focus-visible]:outline-signal-deep"
      >
        <span aria-hidden="true" className={`absolute inset-x-0 top-16 h-0.5 ${HEADER_EDGE}`} />
        <div className="flex h-full flex-col px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            <SiteLogo homeLabel={homeLabel} lines={lines} />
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
            {links.map((link) => (
              <Link
                key={link.id}
                href={`/#${link.id}`}
                onClick={handleClose}
                className="flex min-h-16 items-center border-b border-sand text-title font-semibold text-ink hover:text-signal-deep"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-6 pb-8">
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
