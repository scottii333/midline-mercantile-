/** How long the welcome screen covers the page before the hero starts, in milliseconds. */
export const WELCOME_HERO_START_MS = 1300;

/**
 * Seconds the hero should wait so it plays as the welcome screen parts. Zero when the screen is
 * not shown (reduced motion) or has already gone (the visitor came back to
 * the page by client navigation, long after the first load).
 */
export function welcomeDelay(): number {
  const screen = document.getElementById("welcome");
  if (!screen || getComputedStyle(screen).display === "none") return 0;
  return Math.max(0, WELCOME_HERO_START_MS - performance.now()) / 1000;
}
