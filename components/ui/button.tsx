import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Buttons and button-looking links. Square corners, at least 48px tall (the 44px tap target rule),
 * with hover, focus-visible, active and disabled states.
 */
export const buttonVariants = cva(
  "inline-flex min-h-12 shrink-0 items-center justify-center gap-3 px-6 text-nav font-semibold whitespace-nowrap transition-[background-color,color,transform] duration-200 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal active:translate-y-px disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        signal: "bg-signal text-ink hover:bg-signal-soft",
        brand: "bg-signal-deep text-paper hover:bg-ink",
        ink: "bg-ink text-bone hover:bg-deep",
        outline: "border border-bone/50 text-bone hover:bg-bone hover:text-ink",
      },
      size: {
        md: "min-h-12",
        lg: "min-h-14 px-8",
      },
    },
    defaultVariants: { variant: "signal", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
