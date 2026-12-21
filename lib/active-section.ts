export type SectionPosition = { id: string; top: number };

/**
 * The section a reader is on: the last one whose top has scrolled past `threshold` (px from the
 * viewport top). At the bottom of the page the last section wins, since short closing sections
 * can never reach the threshold. Before the first section, the first one is active.
 */
export function pickActiveSection(
  sections: readonly SectionPosition[],
  threshold: number,
  isAtBottom: boolean,
): string | undefined {
  if (sections.length === 0) return undefined;
  if (isAtBottom) return sections[sections.length - 1].id;

  const passed = sections.filter((section) => section.top <= threshold);
  return (passed.length > 0 ? passed[passed.length - 1] : sections[0]).id;
}
