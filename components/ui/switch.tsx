"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

import { cn } from "@/lib/utils";

/**
 * An on/off switch on Base UI: space or enter toggles it, a screen reader hears it as a switch.
 * It is a pill (a square track in a sharp section, like every other part).
 */
export function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "relative inline-flex h-8 w-14 shrink-0 items-center rounded-chip border border-field-border bg-silver p-0.5 transition-colors duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none data-checked:border-signal-deep data-checked:bg-signal-deep data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-6 rounded-chip bg-paper shadow-card transition-transform duration-200 motion-reduce:transition-none data-checked:translate-x-6 rtl:data-checked:-translate-x-6" />
    </SwitchPrimitive.Root>
  );
}
