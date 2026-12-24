import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = ComponentProps<"div"> & {
  tone?: "light" | "dark";
  /** `h2` when the label is the section's heading. */
  as?: "div" | "h2";
};

/** Small label above a heading, led by the logo's hexagon. A label, not body text, so it is not a <p>. */
export function Eyebrow({
  className,
  tone = "dark",
  as: Tag = "div",
  children,
  ...props
}: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "flex w-fit items-center gap-2.5 text-nav font-semibold",
        tone === "dark" ? "text-slate-mute" : "text-bone",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="h-3 w-2.5 shrink-0 bg-signal [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]"
      />
      {children}
    </Tag>
  );
}
