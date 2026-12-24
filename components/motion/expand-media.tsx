"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

const EXPAND = {
  from: "inset(10% 5% 10% 5% round 24px)",
  to: "inset(0% 0% 0% 0% round 0px)",
  /** Full width before the text at the foot of the section is on screen. */
  start: "top 95%",
  end: "top 30%",
  scrub: 0.6,
} as const;

/**
 * Background layer of a full-bleed section that opens from a rounded frame to the full screen as it
 * scrolls in. Put the photo and its wash inside. Full size without JS and under reduced motion.
 */
export function ExpandMedia({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ref.current,
        { clipPath: EXPAND.from },
        {
          clipPath: EXPAND.to,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: EXPAND.start,
            end: EXPAND.end,
            scrub: EXPAND.scrub,
          },
        },
      );
    });
  });

  return (
    <div ref={ref} data-bleed className="absolute inset-0 isolate -z-10 overflow-hidden">
      {children}
    </div>
  );
}
