import Image from "next/image";

import { Link } from "@/components/ui/link";
import type { BrandLines } from "@/lib/brand";
import { SITE } from "@/lib/site-config";

type SiteLogoProps = { homeLabel: string; lines: BrandLines };

/** The round logo with a two-line lockup. The lockup is visible text, so the image is decorative. */
export function SiteLogo({ homeLabel, lines }: SiteLogoProps) {
  return (
    <Link href="/" className="flex min-h-12 min-w-0 items-center gap-3 text-ink">
      <Image src={SITE.logo} alt="" width={48} height={48} className="size-12 shrink-0" />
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
