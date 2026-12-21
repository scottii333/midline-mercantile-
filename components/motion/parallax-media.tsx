"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** How far the photo drifts across the band's scroll, as % of its own height. */
const DRIFT = { desktop: 12, mobile: 6 } as const;

type ParallaxMediaProps = { children: ReactNode; className?: string };

/**
 * Photo layer of a full-bleed band that moves slower than the page (scrubbed). It is taller than
 * the band, so the drift never shows an edge. Static under reduced motion.
 */
export function ParallaxMedia({ children, className }: ParallaxMediaProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isDesktop, isMobile } = context.conditions as Record<string, boolean>;
          if (!isDesktop && !isMobile) return;
          const drift = isDesktop ? DRIFT.desktop : DRIFT.mobile;
          gsap.fromTo(
            scope.current,
            { yPercent: -drift },
            {
              yPercent: drift,
              ease: "none",
              scrollTrigger: {
                trigger: scope.current?.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        },
      );
    },
    { scope },
  );

  return (
    // A full-bleed background photo, so it may run past the 1400px container (data-bleed).
    <div
      ref={scope}
      data-bleed
      className={cn("absolute inset-x-0 -inset-y-[12%] -z-20", className)}
    >
      {children}
    </div>
  );
}
