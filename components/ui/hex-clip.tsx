/** Id of the rounded hexagon clip path. Use it as `[clip-path:url(#{HEX_CLIP_ID})]`. */
export const HEX_CLIP_ID = "hex-clip";

/**
 * Defines the logo's hexagon, with softened corners, once per page. Render it once; elements use
 * it through `clip-path: url(#hex-clip)`. Takes no space and is hidden from assistive technology.
 */
export function HexClip() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
      <clipPath id={HEX_CLIP_ID} clipPathUnits="objectBoundingBox">
        <path d="M0.430 0.035Q0.500 0.000 0.570 0.035L0.930 0.215Q1.000 0.250 1.000 0.320L1.000 0.680Q1.000 0.750 0.930 0.785L0.570 0.965Q0.500 1.000 0.430 0.965L0.070 0.785Q0.000 0.750 0.000 0.680L0.000 0.320Q0.000 0.250 0.070 0.215Z" />
      </clipPath>
    </svg>
  );
}
