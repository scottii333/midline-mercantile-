import { describe, expect, it } from "vitest";

import { isLocale, localeOf, localizeHref, stripLocale, switchLocale } from "@/lib/i18n/config";

describe("localizeHref", () => {
  it("leaves English paths at the root", () => {
    expect(localizeHref("/the-group", "en")).toBe("/the-group");
  });

  it("prefixes Arabic paths, the homepage included", () => {
    expect(localizeHref("/the-group", "ar")).toBe("/ar/the-group");
    expect(localizeHref("/", "ar")).toBe("/ar");
  });

  it("keeps query strings and hashes", () => {
    expect(localizeHref("/contact?enquiry=partner#enquiry", "ar")).toBe(
      "/ar/contact?enquiry=partner#enquiry",
    );
    expect(localizeHref("/companies#aviation", "ar")).toBe("/ar/companies#aviation");
  });

  it("passes external, mailto, tel and anchor links through", () => {
    for (const href of ["https://example.com", "mailto:a@b.co", "tel:+971", "#main"]) {
      expect(localizeHref(href, "ar")).toBe(href);
    }
  });
});

describe("stripLocale and localeOf", () => {
  it("reads and removes the Arabic prefix", () => {
    expect(localeOf("/ar/contact")).toBe("ar");
    expect(stripLocale("/ar/contact")).toBe("/contact");
    expect(stripLocale("/ar")).toBe("/");
  });

  it("treats unprefixed paths as English", () => {
    expect(localeOf("/contact")).toBe("en");
    expect(stripLocale("/contact")).toBe("/contact");
  });

  it("reads the internal English path the proxy rewrites to", () => {
    expect(localeOf("/en/contact")).toBe("en");
    expect(stripLocale("/en/contact")).toBe("/contact");
    expect(switchLocale("/en/contact", "ar")).toBe("/ar/contact");
  });

  it("does not mistake a path that only starts with 'ar' for Arabic", () => {
    expect(localeOf("/archive")).toBe("en");
  });
});

describe("switchLocale", () => {
  it("swaps the language of the current page", () => {
    expect(switchLocale("/global-presence", "ar")).toBe("/ar/global-presence");
    expect(switchLocale("/ar/global-presence", "en")).toBe("/global-presence");
    expect(switchLocale("/ar", "en")).toBe("/");
  });
});

describe("isLocale", () => {
  it("accepts only supported languages", () => {
    expect(isLocale("ar")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale(null)).toBe(false);
  });
});
