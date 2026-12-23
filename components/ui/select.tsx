"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";

import { FIELD_CONTROL } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * Select on Base UI with our own popup (never the browser's list). The popup opens under the
 * field and flips above it when there is no room below. It is as wide as the field and scrolls
 * inside the space that is left. Arrow keys, typing to jump, Esc and screen readers work as in a
 * native select, and the chosen value still goes out with the form.
 */
const Select = SelectPrimitive.Root;

function SelectValue(props: SelectPrimitive.Value.Props) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

function SelectTrigger({ className, children, ...props }: SelectPrimitive.Trigger.Props) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        FIELD_CONTROL,
        "group flex items-center justify-between gap-3 text-start data-popup-open:border-signal-deep data-popup-open:bg-paper data-popup-open:ring-4 data-popup-open:ring-signal-deep/20",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <SelectPrimitive.Icon
        render={
          <span
            aria-hidden="true"
            className="grid size-7 shrink-0 place-items-center rounded-chip bg-mist text-signal-deep transition-transform duration-200 group-data-popup-open:rotate-180 motion-reduce:transition-none"
          />
        }
      >
        <ChevronDown className="size-4" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({ className, children, ...props }: SelectPrimitive.Popup.Props) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side="bottom"
        align="start"
        sideOffset={8}
        collisionPadding={12}
        alignItemWithTrigger={false}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            "max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-card border border-silver bg-paper p-2 text-ink shadow-lift transition-[opacity,transform] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-2 data-[side=top]:data-starting-style:translate-y-2 motion-reduce:transition-none",
            className,
          )}
          {...props}
        >
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-field px-4 text-field outline-none select-none data-highlighted:bg-mist data-highlighted:text-signal-deep data-selected:font-semibold data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex-1">{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span aria-hidden="true" className="grid size-5 shrink-0 place-items-center" />}
      >
        <Check className="size-4 text-signal-deep" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue };
