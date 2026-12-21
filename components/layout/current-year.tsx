import { cacheLife } from "next/cache";

/** Cached so the year is part of the static shell (Cache Components forbids a raw clock read). */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
