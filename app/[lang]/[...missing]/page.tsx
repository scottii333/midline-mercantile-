import { notFound } from "next/navigation";

/**
 * Any URL no page matches ("/xyz", "/ar/xyz") lands here and renders the branded 404 from
 * `app/[lang]/not-found.tsx` in the page's language. The response is still a 404.
 */
export default function MissingPage() {
  notFound();
}
