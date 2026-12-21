"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const HERO = {
  imageScale: 1.12,
  imageDuration: 1.6,
  riseOffset: 40,
  riseDuration: 1,
  riseStagger: 0.12,
  factsDelay: 0.5,
  factsOffset: 16,
  /** How far the photo drifts, as % of its height, over the hero's scroll. */
  drift: 8,
} as const;

type HeroMotionProps = { children: ReactNode; className?: string };

/**
 * The hero's own timeline, played on load: the photo settles, the headline rises (it never fades,
 * so the LCP text is always visible) and the facts fade in. The photo then drifts slower than the
 * page. Mark parts with `data-hero-image`, `data-hero-rise` and `data-hero-fade`.
 */
export function HeroMotion({ children, className }: HeroMotionProps) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-image]", {
          scale: HERO.imageScale,
          duration: HERO.imageDuration,
          ease: "power3.out",
        });
        gsap.from("[data-hero-rise]", {
          y: HERO.riseOffset,
          duration: HERO.riseDuration,
          stagger: HERO.riseStagger,
          ease: "power3.out",
        });
        gsap.from("[data-hero-fade]", {
          autoAlpha: 0,
          y: HERO.factsOffset,
          duration: 0.8,
          delay: HERO.factsDelay,
          stagger: 0.1,
          ease: "power2.out",
        });
        gsap.to("[data-hero-image-drift]", {
          yPercent: HERO.drift,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} id="top" className={cn(className)} aria-labelledby="hero-title">
      {children}
    </section>
  );
}
