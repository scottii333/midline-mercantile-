"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { welcomeDelay } from "@/lib/welcome";
import { cn } from "@/lib/utils";

const COUNT = {
  /**
   * Load mode (the hero): counts once, starting as the facts plate fades in (0.7s into the hero
   * timeline), after the welcome screen when there is one, so the count is seen, not missed.
   */
  load: { duration: 1.6, ease: "power2.out", delay: 0.8, start: "top bottom" },
  /** Scrub mode (everywhere else): the number follows the scroll, up and back down. */
  scrub: { start: "top 95%", end: "top 55%", scrub: 0.6 },
} as const;

type CountUpProps = {
  value: number;
  className?: string;
  /** false for figures in the hero, which count once instead of following the scroll. */
  isScrubbed?: boolean;
};

/**
 * Counts from 0 to `value`. The server HTML holds the final number exactly once (SEO, no-JS,
 * crawlers, copied text); it settles back on it when the animation ends or motion is off.
 */
export function CountUp({ value, className, isScrubbed = true }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { current: 0 };
        element.textContent = "0";
        const write = () => {
          element.textContent = String(Math.round(counter.current));
        };
        if (isScrubbed) {
          gsap.to(counter, {
            current: value,
            ease: "none",
            onUpdate: write,
            scrollTrigger: { trigger: element, ...COUNT.scrub },
          });
        } else {
          gsap.to(counter, {
            current: value,
            duration: COUNT.load.duration,
            ease: COUNT.load.ease,
            delay: COUNT.load.delay + welcomeDelay(),
            onUpdate: write,
            scrollTrigger: { trigger: element, start: COUNT.load.start, once: true },
          });
        }
        return () => {
          element.textContent = String(value);
        };
      });
    },
    { dependencies: [value, isScrubbed] },
  );

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {value}
    </span>
  );
}
