"use client";

import Image from "next/image";
import type { MouseEvent } from "react";

import { Link } from "@/components/ui/link";
import { useLocale } from "@/hooks/use-locale";
import type { BrandLines } from "@/lib/brand";
import { localizeHref } from "@/lib/i18n/config";
import { SITE } from "@/lib/site-config";

type SiteLogoProps = { homeLabel: string; lines: BrandLines; onNavigate?: () => void };

/**
 * The round logo with a two-line lockup. On the home page it glides up to the hero (the router
 * ignores a link to the page you are on, so this scrolls itself); from any other page it goes
 * home. The lockup is visible text, so the image is decorative.
 */
export function SiteLogo({ homeLabel, lines, onNavigate }: SiteLogoProps) {
  const homePath = localizeHref("/", useLocale());

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();
    if (window.location.pathname !== homePath) return;
    event.preventDefault();
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: isReduced ? "auto" : "smooth" });
    window.history.replaceState(null, "", homePath);
  }

  return (
    <Link
      href="/"
      onClick={handleClick}
      className="flex min-h-12 min-w-0 items-center gap-3 text-ink"
    >
      <Image
        src={SITE.logo}
        alt=""
        width={48}
        height={48}
        unoptimized
        className="size-12 shrink-0"
      />
      <span className="flex min-w-0 flex-col">
        <span className="text-xl leading-none font-extrabold tracking-widest uppercase">
          {lines.top}
        </span>
        <span className="mt-1 text-eyebrow leading-none font-semibold tracking-widest text-signal-deep uppercase">
          {lines.bottom}
        </span>
        <span className="sr-only">{`: ${homeLabel}`}</span>
      </span>
    </Link>
  );
}
