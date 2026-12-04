import { useId } from "react";
import { cn } from "@/lib/cn";

// Four parallelograms leaning at 60°, one per color in a theme badge's strip.
// The viewBox hugs the bars, so the mark's height is exactly the bar height:
// size it with `h-[1cap]` and align it to the baseline to sit flush with the
// capitals of the wordmark beside it. Fills are shades of the site background
// (--logo-1 … --logo-4 in globals.css).
export const LOGO_HEIGHT = 52;
const HEIGHT = LOGO_HEIGHT;
const RUN = 30; // Lean across the full height: 52 / tan(60°).
const WIDTH = 9; // Horizontal bar width; ~7.8 units thick across the lean.
const GAP = 0; // Bars sit flush; the shade steps separate them.
export const LOGO_WIDTH = RUN + 4 * WIDTH + 3 * GAP; // 66
const TOTAL = LOGO_WIDTH;

/** Bar outlines, back to front, for drawing the mark outside React DOM (icons, OG image). */
export const LOGO_PATHS = [0, 1, 2, 3].map((i) => {
  const x = i * (WIDTH + GAP);
  return `M${x} ${HEIGHT} L${x + RUN} 0 L${x + RUN + WIDTH} 0 L${x + WIDTH} ${HEIGHT} Z`;
});

const bars = LOGO_PATHS.map((d, i) => ({ d, fill: `var(--logo-${i + 1})` }));

// Strips along a bar's edges, for bevels. `t` is the strip's horizontal width.
const strip = (i: number, side: "lead" | "trail", t: number) => {
  const x = i * (WIDTH + GAP) + (side === "trail" ? WIDTH - t : 0);
  return `M${x} ${HEIGHT} L${x + RUN} 0 L${x + RUN + t} 0 L${x + t} ${HEIGHT} Z`;
};
const foot = (i: number, t: number) => {
  const x = i * (WIDTH + GAP);
  const dx = (RUN * t) / HEIGHT;
  return `M${x} ${HEIGHT} L${x + dx} ${HEIGHT - t} L${x + WIDTH + dx} ${HEIGHT - t} L${x + WIDTH} ${HEIGHT} Z`;
};
const INDEX = [0, 1, 2, 3];
// Highlights dim with each step back, so the four-shade fade survives the metal.
const SHINE = [1, 0.5, 0.24, 0.1];
// tan(lean) as a skew, so gradients can run across a bar rather than across the box.
const SKEW = (-Math.atan(RUN / HEIGHT) * 180) / Math.PI;

/**
 * The blade layers, as plain SVG children: shared by the site logo (CSS
 * variable fills, a useId prefix) and the Open Graph image (hex fills, a fixed
 * prefix), so the two can't drift apart. A function, not a component, so the
 * OG renderer gets bare SVG elements.
 */
export function bladeLayers(id: string, fills: readonly string[]) {
  const ref = (name: string) => `url(#${id}-${name})`;
  const def = (name: string) => `${id}-${name}`;
  const bars = LOGO_PATHS.map((d, i) => ({ d, fill: fills[i] }));
  return (
    <>
      <defs>
        <filter id={def("cast")} x="-30%" y="-30%" width="170%" height="180%">
          <feGaussianBlur stdDeviation="1.6" />
          <feOffset dx="1.2" dy="2.6" />
        </filter>
        <filter id={def("glow")} x="-50%" y="-60%" width="200%" height="220%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id={def("soft")} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>
        {/* The hotspot lands on the front blade only. */}
        <clipPath id={def("clip")}>
          <path d={LOGO_PATHS[0]} />
        </clipPath>

        {/* Across each blade: a lit bevel on the leading side, a ridge, and a
            falloff into shadow on the trailing side. */}
        {INDEX.map((i) => {
          const x = i * (WIDTH + GAP) + RUN;
          return (
            <linearGradient
              key={i}
              id={def(`bevel${i}`)}
              gradientUnits="userSpaceOnUse"
              x1={x}
              y1="0"
              x2={x + WIDTH}
              y2="0"
              gradientTransform={`skewX(${SKEW})`}
            >
              <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
              <stop offset="0.18" stopColor="#fff" stopOpacity="0.06" />
              <stop offset="0.42" stopColor="#fff" stopOpacity="0.14" />
              <stop offset="0.7" stopColor="#000" stopOpacity="0.06" />
              <stop offset="1" stopColor="#000" stopOpacity="0.3" />
            </linearGradient>
          );
        })}

        {/* Top-down light shared by all blades, so it reads as one source. */}
        <linearGradient id={def("light")} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={HEIGHT}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="0.06" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.4" stopColor="#fff" stopOpacity="0.03" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id={def("edge")} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={HEIGHT}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.15" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.02" />
        </linearGradient>
        <radialGradient
          id={def("spec")}
          gradientUnits="userSpaceOnUse"
          cx={RUN + 6}
          cy="5"
          r="14"
          gradientTransform={`translate(${RUN + 6} 5) scale(1.6 0.6) translate(${-(RUN + 6)} -5)`}
        >
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Shadow cast down and to the right onto the page. */}
      <g filter={ref("cast")} opacity="0.55">
        {LOGO_PATHS.map((d) => (
          <path key={d} d={d} fill="#000" />
        ))}
      </g>
      {/* A soft glow the blades give off. */}
      <g filter={ref("glow")} opacity="0.38">
        {bars.map(({ d, fill }) => (
          <path key={d} d={d} fill={fill} />
        ))}
      </g>

      {bars.map(({ d, fill }) => (
        <path key={d} d={d} fill={fill} />
      ))}
      {INDEX.map((i) => (
        <path key={i} d={LOGO_PATHS[i]} fill={ref(`bevel${i}`)} opacity={SHINE[i]} />
      ))}
      {INDEX.map((i) => (
        <path key={i} d={LOGO_PATHS[i]} fill={ref("light")} opacity={0.15 + 0.85 * SHINE[i]} />
      ))}

      {/* Dark trailing edges and feet: the blades' undersides. */}
      {INDEX.map((i) => (
        <path key={i} d={strip(i, "trail", 0.9)} fill="#000" opacity="0.35" />
      ))}
      {INDEX.map((i) => (
        <path key={i} d={foot(i, 1)} fill="#000" opacity="0.3" />
      ))}

      {/* The honed leading edge, with a slight bloom. */}
      <g filter={ref("soft")} opacity="0.6">
        {INDEX.map((i) => (
          <path key={i} d={strip(i, "lead", 1.4)} fill={ref("edge")} opacity={SHINE[i]} />
        ))}
      </g>
      {INDEX.map((i) => (
        <path key={i} d={strip(i, "lead", 0.7)} fill={ref("edge")} opacity={0.12 + 0.88 * SHINE[i]} />
      ))}

      {/* Specular hotspot near the tips, kept on the metal. */}
      <ellipse
        clipPath={ref("clip")}
        cx={RUN + 6}
        cy="5"
        rx="16"
        ry="8"
        fill={ref("spec")}
      />
    </>
  );
}

/**
 * The mark as four polished steel blades. Built up in layers, back to front:
 * a shadow cast on the page, a faint bloom, the base shades, a bevelled
 * cross-section across each blade, top-down light, dark trailing and foot
 * edges, a honed leading edge with a little bloom, and a specular hotspot near
 * the tip. Pass `flat` for the plain fills (tiny sizes, print).
 */
export function Logo({ className, flat = false }: { className?: string; flat?: boolean }) {
  const id = useId().replace(/:/g, "");

  if (flat) {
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

  return (
    <svg
      viewBox={`0 0 ${TOTAL} ${HEIGHT}`}
      aria-hidden
      overflow="visible"
      className={cn("h-[1cap] w-auto shrink-0", className)}
      style={{ aspectRatio: `${TOTAL} / ${HEIGHT}` }}
    >
      {bladeLayers(id, bars.map((b) => b.fill))}
    </svg>
  );
}
