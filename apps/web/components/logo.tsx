import { cn } from "@/lib/cn";

// Four parallelograms leaning at 60°, one per color in a theme badge's strip.
// The viewBox hugs the bars, so the mark's height is exactly the bar height:
// size it with `h-[1cap]` and align it to the baseline to sit flush with the
// capitals of the wordmark beside it. Fills are shades of the site background
// (--logo-1 … --logo-4 in globals.css).
const HEIGHT = 52;
const RUN = 30; // Lean across the full height: 52 / tan(60°).
const WIDTH = 9; // Horizontal bar width; ~7.8 units thick across the lean.
const GAP = 0; // Bars sit flush; the shade steps separate them.
const TOTAL = RUN + 4 * WIDTH + 3 * GAP; // 66

const bars = [1, 2, 3, 4].map((n, i) => {
  const x = i * (WIDTH + GAP);
  const d = `M${x} ${HEIGHT} L${x + RUN} 0 L${x + RUN + WIDTH} 0 L${x + WIDTH} ${HEIGHT} Z`;
  return { d, fill: `var(--logo-${n})` };
});

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${TOTAL} ${HEIGHT}`}
      aria-hidden
      className={cn("h-[1cap] w-auto shrink-0", className)}
      style={{ aspectRatio: `${TOTAL} / ${HEIGHT}` }}
    >
      {bars.map(({ d, fill }) => (
        <path key={d} d={d} fill={fill} />
      ))}
    </svg>
  );
}
