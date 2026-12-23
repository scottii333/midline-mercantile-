"use client";

import { useRef, type ReactNode } from "react";

import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { welcomeDelay } from "@/lib/welcome";
import { cn } from "@/lib/utils";

const HERO = {
  imageScale: 1.12,
  imageDuration: 1.1,
  /** Words of the headline rise one after another, never fading, so the text is always readable. */
  wordOffset: 56,
  wordDuration: 0.7,
  wordStagger: 0.055,
  riseOffset: 28,
  riseDuration: 0.65,
  riseStagger: 0.08,
  /** The buttons and the facts plate fade in as well; they are not the LCP element. */
  fadeOffset: 24,
  fadeDuration: 0.6,
  fadeStagger: 0.07,
  cellStagger: 0.06,
  /** How far the photo drifts, as % of its height, over the hero's scroll. */
  drift: 8,
} as const;

type HeroMotionProps = { children: ReactNode; className?: string };

/**
 * The hero's own timeline, played on load: the photo settles, the eyebrow and lede rise, the
 * headline rises word by word (it never fades, so the LCP text is always visible), then the
 * buttons, the facts plate and each fact fade in one after another. The photo then drifts slower
 * than the page. Mark parts with `data-hero-image`, `data-hero-rise`, `data-hero-title`,
 * `data-hero-fade` and `data-hero-cell`.
 */
export function HeroMotion({ children, className }: HeroMotionProps) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-hero-title]", { type: "words" });
        gsap.set(split.words, { display: "inline-block" });

        const timeline = gsap.timeline({
          delay: welcomeDelay(),
          defaults: { ease: "power3.out" },
        });
        timeline
          .from("[data-hero-image]", { scale: HERO.imageScale, duration: HERO.imageDuration }, 0)
          .from(
            "[data-hero-rise]",
            { y: HERO.riseOffset, duration: HERO.riseDuration, stagger: HERO.riseStagger },
            0.1,
          )
          .from(
            split.words,
            { y: HERO.wordOffset, duration: HERO.wordDuration, stagger: HERO.wordStagger },
            0.2,
          )
          .from(
            "[data-hero-fade]",
            {
              autoAlpha: 0,
              y: HERO.fadeOffset,
              duration: HERO.fadeDuration,
              stagger: HERO.fadeStagger,
            },
            0.4,
          )
          .from(
            "[data-hero-cell]",
            { autoAlpha: 0, y: HERO.riseOffset, duration: 0.5, stagger: HERO.cellStagger },
            0.7,
          );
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
        return () => split.revert();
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
