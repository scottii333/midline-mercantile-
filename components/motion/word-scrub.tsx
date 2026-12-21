"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const SCRUB = {
  /** Words that have not been reached yet. */
  dimmed: 0.18,
  start: "top 85%",
  end: "bottom 45%",
  scrub: 0.5,
  stagger: 1,
} as const;

type WordScrubProps = { text: string; className?: string };

/**
 * One short statement whose words fill in as the page scrolls. Split by words, never letters, so
 * Arabic stays joined. Fully visible without JS or under reduced motion.
 */
export function WordScrub({ text, className }: WordScrubProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: SCRUB.dimmed },
          {
            opacity: 1,
            ease: "none",
            stagger: SCRUB.stagger,
            scrollTrigger: {
              trigger: ref.current,
              start: SCRUB.start,
              end: SCRUB.end,
              scrub: SCRUB.scrub,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={cn(className)}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} data-word>
          {word}
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
}
