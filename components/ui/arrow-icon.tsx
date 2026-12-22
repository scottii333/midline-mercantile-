import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

const BADGE_TONES = {
  /** On light backgrounds. */
  dark: "bg-ink text-bone",
  /** On dark sections and photos. */
  signal: "bg-signal text-ink",
} as const;

type ArrowIconProps = {
  /** `right` for links inside the site, `up-right` for links that open another site, `up` for back to top. */
  direction?: "right" | "up-right" | "up";
  /** `badge` puts the arrow in a filled circle; `plain` is the bare arrow, for buttons with their own fill. */
  variant?: "plain" | "badge";
  tone?: keyof typeof BADGE_TONES;
  className?: string;
};

/** The one arrow used on every button and link. Decorative; it nudges forward when its link is hovered. */
export function ArrowIcon({
  direction = "right",
  variant = "plain",
  tone = "signal",
  className,
}: ArrowIconProps) {
  const Icon = { right: ArrowRight, "up-right": ArrowUpRight, up: ArrowUp }[direction];
  const icon = (
    <Icon
      aria-hidden="true"
      className={cn(
        // Mirrored on right-to-left pages, where "forward" points left.
        "size-4 shrink-0 transition-transform duration-300 in-[a:hover]:translate-x-0.5 motion-reduce:transition-none rtl:-scale-x-100 rtl:in-[a:hover]:-translate-x-0.5",
        variant === "plain" && className,
      )}
    />
  );
  if (variant === "plain") return icon;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-grid size-8 shrink-0 place-items-center rounded-full",
        BADGE_TONES[tone],
        className,
      )}
    >
      {icon}
    </span>
  );
}
