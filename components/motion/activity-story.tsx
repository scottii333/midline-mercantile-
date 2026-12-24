"use client";

import { useRef, type FocusEvent, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

/** When the panels stack. Same condition as the `deck` variant in globals.css. */
const DECK_QUERY =
  "(min-width: 64rem) and (min-height: 44rem) and (prefers-reduced-motion: no-preference)";

const STORY = {
  /** Each photo settles from this scale while its panel comes up the screen. */
  imageScale: 1.18,
  /** The panel being covered steps back to this. */
  covered: { scale: 0.96, opacity: 0.35 },
  scrub: 0.6,
} as const;

/**
 * Keyboard focus can land on a panel that others cover, and the browser sees no need to scroll as
 * the panel is stuck on screen. This scrolls to where that panel is on top.
 */
function handleFocus(event: FocusEvent<HTMLElement>) {
  if (!event.target.matches(":focus-visible") || !window.matchMedia(DECK_QUERY).matches) return;
  const item = event.target.closest<HTMLElement>("[data-story-item]");
  const list = item?.parentElement;
  if (!item || !list) return;
  let top = list.getBoundingClientRect().top + window.scrollY;
  for (const panel of list.children) {
    if (panel === item) break;
    top += panel.getBoundingClientRect().height;
  }
  window.scrollTo({ top: top - parseFloat(getComputedStyle(item).top) });
}

/**
 * Stacked activity panels. The stacking itself is CSS (`position: sticky`, see ActivityItem), so it
 * works without this file; here the photos settle and each covered panel steps back, scrubbed.
 * On small or short screens and under reduced motion the panels are a plain list.
 */
export function ActivityStory({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const items = gsap.utils.toArray<HTMLElement>("[data-story-item]", scope.current);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        items.forEach((item) => {
          gsap.fromTo(
            item.querySelector("[data-story-photo]"),
            { scale: STORY.imageScale },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "top 15%",
                scrub: STORY.scrub,
              },
            },
          );
        });
      });

      mm.add(DECK_QUERY, () => {
        items.slice(0, -1).forEach((item, index) => {
          gsap.to(item.querySelector("[data-story-body]"), {
            ...STORY.covered,
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: {
              trigger: items[index + 1],
              start: "top 80%",
              end: "top 15%",
              scrub: STORY.scrub,
            },
          });
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope} onFocus={handleFocus}>
      {children}
    </div>
  );
}
