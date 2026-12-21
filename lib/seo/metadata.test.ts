import { describe, expect, it } from "vitest";

import { localeAlternates, pageMetadata, robotsFor } from "@/lib/seo/metadata";

describe("seo metadata", () => {
  it("keeps English canonical at the root and Arabic under /ar", () => {
    expect(localeAlternates("/privacy", "en").canonical).toBe("/privacy");
    expect(localeAlternates("/privacy", "ar").canonical).toBe("/ar/privacy");
  });

  it("noindexes Arabic until it is reviewed", () => {
    expect(robotsFor("en")).toBeUndefined();
    expect(robotsFor("ar")).toEqual({ index: false, follow: true });
  });

  it("builds page metadata with Open Graph in the page's language", () => {
    const metadata = pageMetadata({ title: "T", description: "D" }, "/privacy", "ar");

    expect(metadata.openGraph).toMatchObject({ locale: "ar_AE", url: "/ar/privacy" });
  });
});
