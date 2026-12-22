import { describe, expect, it } from "vitest";

import { organizationJsonLd, serializeJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";

describe("json-ld", () => {
  it("escapes < so a string cannot close the script tag", () => {
    const output = serializeJsonLd({ name: "</script><b>" });

    expect(output).not.toContain("<");
    expect(JSON.parse(output)).toEqual({ name: "</script><b>" });
  });

  it("describes the organization without unconfirmed facts", () => {
    const data = organizationJsonLd();

    expect(data["@type"]).toBe("Organization");
    expect(data.legalName).toBe("Midline Mercantile FZE");
    expect(data.logo).toMatch(/^https:\/\/midlinemercantile\.com\/images\/.+\.png$/);
    expect(data).not.toHaveProperty("address");
    expect(data).not.toHaveProperty("telephone");
    expect(data).not.toHaveProperty("foundingDate");
  });

  it("links the website to its publisher", () => {
    expect(websiteJsonLd().publisher).toEqual({ "@id": expect.stringContaining("#organization") });
  });
});
