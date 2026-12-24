"use client";

import { PHOTO_SIZES_PATH } from "@/lib/image-widths";

/** An imported photo: `/_next/static/.../crane-and-excavator.<hash>.webp`. */
const IMPORTED_PHOTO = /\/([a-z0-9-]+)\.([^./]+)\.webp$/;

/**
 * Points `next/image` at the photo sizes saved in `public/images/sized` instead of Vercel's image
 * optimizer, whose free quota ran out and left the live site without photos. The hash of the
 * source photo goes in the query, so a replaced photo is never served from an old cache.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const photo = IMPORTED_PHOTO.exec(src);
  if (!photo) return src;
  const [, name, hash] = photo;
  return `${PHOTO_SIZES_PATH}/${name}-${width}.webp?v=${hash}`;
}
