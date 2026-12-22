export type BrandLines = { top: string; bottom: string };

/**
 * The two-line lockup used beside the logo: the first word on top, the rest of the name and the
 * legal form below ("Midline" over "Mercantile · FZE"). Works for any language, since it only
 * splits on spaces and reads the legal form from the legal name.
 */
export function brandLines(name: string, legalName: string): BrandLines {
  const [top = name, ...rest] = name.split(" ");
  const legalForm = legalName.replace(name, "").trim();
  const bottom = [rest.join(" "), legalForm].filter(Boolean).join(" · ");
  return { top, bottom };
}
