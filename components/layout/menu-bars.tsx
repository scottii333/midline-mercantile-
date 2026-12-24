import { cn } from "@/lib/utils";

const BAR =
  "absolute inset-x-0 h-0.5 rounded-full bg-current transition-[translate,rotate,scale] duration-300 ease-power3-out";

/** The menu icon: a long and a short line that turn into a cross while the menu is open. */
export function MenuBars({ isOpen }: { isOpen: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-3 w-6">
      <span className={cn(BAR, "top-0", isOpen && "translate-y-1.25 rotate-45")} />
      <span
        className={cn(
          BAR,
          "bottom-0",
          isOpen
            ? "-translate-y-1.25 -rotate-45"
            : "translate-x-1 scale-x-[0.667] rtl:-translate-x-1",
        )}
      />
    </span>
  );
}
