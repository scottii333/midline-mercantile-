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

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Where the hero photos are: "02 / 05", a bar for each photo that fills while it shows, and the
 * name of the current one. Each bar is a button that jumps to its photo (44px tall to tap).
 */
export function HeroSlideStatus({ labels, groupLabel, goLabel, className }: HeroSlideStatusProps) {
  const { active, isReady } = useSyncExternalStore(
    heroSlides.subscribe,
    heroSlides.getSnapshot,
    heroSlides.getServerSnapshot,
  );

  return (
    <div
      role="group"
      aria-label={groupLabel}
      className={cn("flex flex-wrap items-center gap-x-5 gap-y-1", className)}
    >
      <span className="text-nav font-semibold tabular-nums" aria-hidden="true">
        {pad(active + 1)} / {pad(labels.length)}
      </span>
      <div className="flex w-full max-w-xs flex-1">
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-label={`${goLabel} ${index + 1}: ${label}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => heroSlides.goTo(index)}
            className="group flex h-11 min-w-11 flex-1 items-center rounded-chip px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span className="relative block h-1 w-full overflow-hidden rounded-chip bg-bone/25 transition-colors group-hover:bg-bone/45">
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
          </button>
        ))}
      </div>
      <span aria-live="off" className="min-w-20 text-nav">
        {labels[active]}
      </span>
    </div>
  );
}
