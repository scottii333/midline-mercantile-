import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = ComponentProps<"div"> & {
  tone?: "light" | "dark";
  /** `h2` when the label is the section's heading. */
  as?: "div" | "h2";
};

/** Small label above a heading, led by a signal rule. A pill in round sections, a square tag in sharp ones. A label, not body text, so it is not a <p>. */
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
        "inline-flex w-fit items-center gap-3 rounded-chip border px-4 py-1.5 text-eyebrow font-semibold uppercase",
        tone === "dark"
          ? "border-silver bg-mist text-slate-mute"
          : "border-bone/30 bg-bone/10 text-signal-soft",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-signal" />
      {children}
    </Tag>
  );
}
