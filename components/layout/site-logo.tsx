import Image from "next/image";

import { Link } from "@/components/ui/link";
import { SITE } from "@/lib/site-config";

type SiteLogoProps = { name: string; homeLabel: string };

/** The round logo beside the company name. The name is visible text, so the image is decorative. */
export function SiteLogo({ name, homeLabel }: SiteLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${name}: ${homeLabel}`}
      className="flex min-h-12 items-center gap-3 text-bone"
    >
      <Image src={SITE.logo} alt="" width={44} height={44} className="size-11 shrink-0" />
      <span className="text-nav font-semibold tracking-wide">{name}</span>
    </Link>
  );
}
