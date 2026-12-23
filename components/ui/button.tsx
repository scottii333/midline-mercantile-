import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Buttons and button-looking links. Pill-shaped like the round logo, 44px tall (the tap target
 * minimum) or 48px large, with hover, focus-visible, active and disabled states.
 */
export const buttonVariants = cva(
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-button px-6 text-nav font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:translate-y-px active:scale-98 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none motion-reduce:transition-none",
  {
    variants: {
      variant: {
        signal: "bg-signal text-ink hover:bg-signal-soft hover:shadow-lift active:bg-signal-soft",
        brand: "bg-signal-deep text-paper hover:bg-dusk hover:shadow-lift active:bg-deep",
        ink: "bg-ink text-bone hover:bg-deep hover:shadow-lift active:bg-night",
        outline: "border border-bone/60 text-bone hover:bg-bone hover:text-ink active:bg-sand",
      },
      size: {
        md: "min-h-11",
        lg: "min-h-12 px-7",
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
