import { useEffect, useState } from "react";

import { pickActiveSection } from "@/lib/active-section";

const SCROLL_SPY = {
  /**
   * Px from the viewport top a section must pass to become active. Just below the 112px
   * `scroll-mt-28` anchor offset, so the section a contents link jumps to is the one highlighted.
   */
  threshold: 160,
  /** Distance in px from the page bottom that still counts as "at the bottom". */
  bottomTolerance: 4,
} as const;

/** Id of the section the reader is on, updated once per frame while scrolling. */
export function useActiveSection(ids: readonly string[]): string | undefined {
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);
  const idsKey = ids.join(" ");

  useEffect(() => {
    const elements = idsKey
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    let frame = 0;

    function update() {
      frame = 0;
      const root = document.documentElement;
      const isAtBottom =
        window.innerHeight + window.scrollY >= root.scrollHeight - SCROLL_SPY.bottomTolerance;
      const positions = elements.map((element) => ({
        id: element.id,
        top: element.getBoundingClientRect().top,
      }));
      setActiveId(pickActiveSection(positions, SCROLL_SPY.threshold, isAtBottom));
    }

    function handleScroll() {
      if (frame === 0) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [idsKey]);

  return activeId;
}
