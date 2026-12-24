"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

/** Which entrance an element gets: `data-reveal` (text), `data-reveal="card"`, `"rise"`, `"side"`, `"line"` or `"grow"`. */
export type RevealVariant = "text" | "card" | "rise" | "side" | "line" | "grow";

/**
 * The entrance language. Every entrance is scrubbed to scroll, so it plays forward as the element
 * comes up the screen and backward as it leaves, every time.
 * - text: uncovered from the bottom like a mask lifting, while it rises a little.
 * - card: rises and tilts up into place.
 * - rise: the quiet one, for grids of many cards: fades in while it rises a little.
 * - side: wipes in from the reading start edge (left in English, right in Arabic), sliding in
 *   from that edge too. It never starts pushed toward the end edge: an offset that way would widen
 *   the page and make phones zoom out (and count as layout shift).
 * - line: a rule or hairline draws itself from the start edge.
 * - grow: one centred object scales up into place.
 * Masks end at -10% on every side, so focus outlines, glows and shadows are never clipped.
 */
export const REVEAL = {
  variants: {
    text: {
      from: { y: 32, clipPath: "inset(-10% -10% 100% -10%)" },
      to: { y: 0, clipPath: "inset(-10% -10% -10% -10%)" },
    },
    card: {
      from: {
        y: 80,
        scale: 0.92,
        rotationX: 10,
        transformPerspective: 1200,
        transformOrigin: "50% 100%",
      },
      to: { y: 0, scale: 1, rotationX: 0 },
    },
    rise: { from: { y: 40, autoAlpha: 0 }, to: { y: 0, autoAlpha: 1 } },
    side: {
      from: { x: -32, clipPath: "inset(-10% 100% -10% -10%)" },
      to: { x: 0, clipPath: "inset(-10% -10% -10% -10%)" },
    },
    line: { from: { scaleX: 0 }, to: { scaleX: 1 } },
    grow: { from: { scale: 0.7 }, to: { scale: 1 } },
  },
  /**
   * The entrance runs while the element's top travels from 98% to 74% of the viewport, so a heading is
   * whole well before it is read and never rests half-uncovered. Only the end is clamped to the
   * page's scroll range: content near the bottom (the footer) still finishes on short pages. The start stays unclamped, so content already
   * on screen at load has start < end and shows in full, rather than both clamping to 0.
   */
  start: "top 98%",
  end: "clamp(top 74%)",
  /** Seconds the element takes to catch up with the scroll position, so scrubbing feels smooth. */
  scrub: 0.6,
} as const;

function variantOf(element: HTMLElement): RevealVariant {
  const value = element.dataset.reveal;
  return value && value in REVEAL.variants ? (value as RevealVariant) : "text";
}

/** Mirrors the horizontal parts of a variant on right-to-left pages. */
function forDirection(variant: RevealVariant, isRtl: boolean) {
  const { from, to } = REVEAL.variants[variant];
  if (!isRtl) return { from, to };
  if (variant === "side") return { from: { x: 32, clipPath: "inset(-10% -10% -10% 100%)" }, to };
  if (variant === "line") return { from: { ...from, transformOrigin: "100% 50%" }, to };
  return { from, to };
}

/**
 * Scroll-scrubbed entrances for a section: every descendant marked `data-reveal` gets the entrance
 * of its variant. Server HTML is fully visible; nothing moves under reduced motion or without JS.
 * Renders `display: contents`, so it adds no box to the layout.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isRtl = document.documentElement.dir === "rtl";
        gsap.utils.toArray<HTMLElement>("[data-reveal]", scope.current).forEach((element) => {
          const variant = variantOf(element);
          const { from, to } = forDirection(variant, isRtl);
          const origin = variant === "line" && !isRtl ? { transformOrigin: "0% 50%" } : {};
          gsap.fromTo(
            element,
            { ...from, ...origin },
            {
              ...to,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: REVEAL.start,
                end: REVEAL.end,
                scrub: REVEAL.scrub,
              },
            },
          );
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="contents">
      {children}
    </div>
  );
}
