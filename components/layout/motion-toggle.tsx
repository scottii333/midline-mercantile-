"use client";

import { useState } from "react";

type MotionToggleProps = { pauseLabel: string; playLabel: string; className?: string };

/**
 * Stops and restarts every looping animation on the page (WCAG 2.2.2). It sets
 * `data-motion="paused"` on <html>; globals.css pauses all animations under it.
 */
export function MotionToggle({ pauseLabel, playLabel, className }: MotionToggleProps) {
  const [isPaused, setIsPaused] = useState(false);

  function handleToggle() {
    const next = !isPaused;
    setIsPaused(next);
    if (next) document.documentElement.dataset.motion = "paused";
    else delete document.documentElement.dataset.motion;
  }

  return (
    <button type="button" onClick={handleToggle} aria-pressed={isPaused} className={className}>
      {isPaused ? playLabel : pauseLabel}
    </button>
  );
}
