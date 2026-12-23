import { cn } from "@/lib/utils";

type Hex = { box: string; motion: string; look: string; isFilled?: boolean };

/** Hexagons (the honeycomb of the logo) in different sizes, each drifting on its own slow loop. */
const HEXES: readonly Hex[] = [
  {
    box: "top-[12%] end-[6%] size-24 lg:size-40",
    motion: "[animation-duration:11s]",
    look: "text-signal-soft/45",
  },
  {
    box: "top-[48%] end-[28%] size-12 lg:size-16",
    motion: "[animation-duration:8s] [animation-delay:-3s] [animation-direction:alternate-reverse]",
    look: "text-bone/30",
  },
  {
    box: "bottom-[16%] start-[7%] size-20 lg:size-28",
    motion: "[animation-duration:13s] [animation-delay:-6s]",
    look: "text-signal/40",
    isFilled: true,
  },
  {
    box: "top-[24%] start-[44%] size-8 lg:size-12",
    motion: "[animation-duration:9s] [animation-delay:-2s] [animation-direction:alternate-reverse]",
    look: "text-signal-soft/35",
  },
  {
    box: "bottom-[8%] end-[14%] size-14 lg:size-20",
    motion: "[animation-duration:14s] [animation-delay:-8s]",
    look: "text-bone/25",
    isFilled: true,
  },
];

/**
 * Decorative hexagons that drift and turn on a loop, behind the text of a dark section. Needs a
 * positioned, `overflow-hidden` parent. Static under reduced motion; the footer's pause control
 * stops them.
 */
export function FloatingHexes({ className }: { className?: string }) {
  return (
    <div
      data-bleed
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      {HEXES.map((hex) => (
        <svg
          key={hex.box}
          viewBox="0 0 100 115"
          fill={hex.isFilled ? "currentColor" : "none"}
          fillOpacity={hex.isFilled ? 0.12 : undefined}
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
          className={cn("absolute animate-hex-float", hex.box, hex.motion, hex.look)}
        >
          <path d="M50 2 98 29v57l-48 27L2 86V29z" />
        </svg>
      ))}
    </div>
  );
}
