import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type EyebrowProps = ComponentProps<"div"> & {
  tone?: "light" | "dark";
  /** `h2` when the label is the section's heading. */
  as?: "div" | "h2";
};

/** Small label above a heading, led by a signal rule. A label, not body text, so it is not a <p>. */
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
        "flex items-center gap-3 text-eyebrow font-semibold uppercase",
        tone === "dark" ? "text-slate-mute" : "text-signal-soft",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="h-0.5 w-8 shrink-0 bg-signal" />
      {children}
    </Tag>
  );
}
