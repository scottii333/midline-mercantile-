"use client";

import { useSyncExternalStore } from "react";

import { heroSlides, SLIDE_INTERVAL_MS } from "@/components/motion/hero-slide-store";
import { cn } from "@/lib/utils";

type HeroSlideStatusProps = {
  labels: readonly string[];
  groupLabel: string;
  goLabel: string;
  className?: string;
};

/**
 * The hero photos as a row of named tabs, each under a line that fills while its photo shows. A
 * tab jumps to its photo. Phones have no room for five names, so they show the current one only.
 */
export function HeroSlideStatus({ labels, groupLabel, goLabel, className }: HeroSlideStatusProps) {
  const { active, isReady } = useSyncExternalStore(
    heroSlides.subscribe,
    heroSlides.getSnapshot,
    heroSlides.getServerSnapshot,
  );

  return (
    <div role="group" aria-label={groupLabel} className={cn(className)}>
      <div className="flex gap-2 sm:gap-4">
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-label={`${goLabel} ${index + 1}: ${label}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => heroSlides.goTo(index)}
            className="group flex min-h-11 min-w-11 flex-1 flex-col justify-center gap-3 text-start"
          >
            <span className="relative block h-0.5 w-full overflow-hidden bg-bone/35 transition-colors group-hover:bg-bone/60">
              <span
                key={index === active ? `on-${active}-${String(isReady)}` : "idle"}
                style={{ animationDuration: `${SLIDE_INTERVAL_MS}ms` }}
                className={cn(
                  "absolute inset-0 origin-left bg-signal rtl:origin-right",
                  index < active && "scale-x-100",
                  index > active && "scale-x-0",
                  index === active &&
                    (isReady
                      ? "animate-slide-progress motion-reduce:scale-x-100 motion-reduce:animate-none"
                      : "scale-x-0 motion-reduce:scale-x-100"),
                )}
              />
            </span>
            <span
              className={cn(
                "hidden text-nav transition-colors sm:block",
                index === active ? "font-semibold text-bone" : "text-bone/80 group-hover:text-bone",
              )}
            >
              {label}
            </span>
          </button>
        ))}
      </div>
      <span aria-hidden="true" className="text-nav font-semibold sm:hidden">
        {labels[active]}
      </span>
    </div>
  );
}
