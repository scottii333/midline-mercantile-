/**
 * Saves every photo in `public/images` at each width in `PHOTO_WIDTHS`, as WebP (read by every
 * current browser). Run `npm run images` after adding or replacing a photo and commit the result.
 * `sharp` comes with Next.js.
 */
import { mkdir, readdir } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

import { PHOTO_SIZES_PATH, PHOTO_WIDTHS } from "../lib/image-widths.ts";

const SOURCE = join(import.meta.dirname, "../public/images");
const OUTPUT = join(import.meta.dirname, "../public", PHOTO_SIZES_PATH);
const WEBP = { quality: 70, effort: 6 };

const photos = (await readdir(SOURCE)).filter((file) => file.endsWith(".webp"));
await mkdir(OUTPUT, { recursive: true });
await Promise.all(
  photos.flatMap((file) =>
    PHOTO_WIDTHS.map((width) =>
      sharp(join(SOURCE, file))
        .resize({ width, withoutEnlargement: true })
        .webp(WEBP)
        .toFile(join(OUTPUT, `${parse(file).name}-${width}.webp`)),
    ),
  ),
);
