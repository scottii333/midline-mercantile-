import { COMPANY } from "@/content/company";
import { HOME_META } from "@/content/home";
import { SITE } from "@/lib/site-config";

type JsonLd = Record<string, unknown>;

/** The company as an entity. Only facts from `content/`; no address or phone until confirmed. */
export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: COMPANY.name.en,
    legalName: COMPANY.legalName.en,
    alternateName: COMPANY.name.ar,
    url: SITE.url,
    logo: `${SITE.url}${SITE.logoPng.large}`,
    description: HOME_META.en.description,
    knowsAbout: [
      "Construction equipment",
      "Heavy trucks",
      "Gypsum board production lines",
      "Glass production lines",
    ],
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    inLanguage: ["en", "ar"],
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

/** Serialised for a `<script>`: `<` is escaped so a string can never close the tag. */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
