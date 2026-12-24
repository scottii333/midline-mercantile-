import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import imageLoader from "@/lib/image-loader";
import { PHOTO_SIZES_PATH, PHOTO_WIDTHS } from "@/lib/image-widths";

const PUBLIC = join(process.cwd(), "public");
const photos = readdirSync(join(PUBLIC, "images")).filter((file) => file.endsWith(".webp"));

describe("imageLoader", () => {
  it("points an imported photo at its saved size", () => {
    const src = "/_next/static/immutable/media/crane-and-excavator.1-_ep4b_vg0mh.webp";
    expect(imageLoader({ src, width: 640 })).toBe(
      `${PHOTO_SIZES_PATH}/crane-and-excavator-640.webp?v=1-_ep4b_vg0mh`,
    );
  });

  it("leaves other files alone", () => {
    expect(imageLoader({ src: "/images/logo.svg", width: 640 })).toBe("/images/logo.svg");
  });

  it.each(photos)("%s has every size on disk (run `npm run images`)", (file) => {
    const src = `/_next/static/media/${file.replace(".webp", ".hash.webp")}`;
    const missing = PHOTO_WIDTHS.map((width) => imageLoader({ src, width }).split("?")[0]).filter(
      (path) => !existsSync(join(PUBLIC, path)),
    );
    expect(photos.length).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });
});
