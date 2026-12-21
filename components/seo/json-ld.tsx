import { serializeJsonLd } from "@/lib/seo/json-ld";

/** Structured data for search engines and AI assistants, rendered in the server HTML. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
