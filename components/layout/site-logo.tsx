import { Link } from "@/components/ui/link";

type SiteLogoProps = { name: string; homeLabel: string };

/** The mark is a square with an amber bar through its middle: the "midline". */
export function SiteLogo({ name, homeLabel }: SiteLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${name}: ${homeLabel}`}
      className="flex min-h-12 items-center gap-3 text-bone"
    >
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0">
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <rect x="1" y="14" width="30" height="4" className="fill-amber" />
      </svg>
      <span className="text-nav font-semibold tracking-wide">{name}</span>
    </Link>
  );
}
