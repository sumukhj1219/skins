import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { macFontStack } from "./fonts";

const glyph = "fill-none stroke-[1.2]";

// Sonoma's close, minimize and zoom buttons; the glyphs appear on hover, as on macOS.
const trafficLights = [
  {
    fill: "#ff5f57",
    rim: "#e2463f",
    path: "M3.5 3.5l5 5M8.5 3.5l-5 5",
    stroke: "stroke-[#4d0000]/70",
  },
  { fill: "#febc2e", rim: "#e1a116", path: "M3 6h6", stroke: "stroke-[#5a3d00]/70" },
  { fill: "#28c840", rim: "#14ae2e", path: "M4 8V4h4M8 4v4H4", stroke: "stroke-[#003e00]/70" },
];

export function WindowFrame({
  title,
  titleBar,
  seamless = false,
  gradient = false,
  children,
}: {
  title?: string;
  titleBar?: ReactNode;
  /** Title bar in the content's background with no divider, as terminals draw it. */
  seamless?: boolean;
  /** Paint the theme's gradient (--p-gradient) behind the whole window, as Ghostty does. */
  gradient?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className="relative flex h-full flex-col overflow-hidden rounded-sm bg-(--p-surface-base) text-(--p-text-primary) shadow-[0_0_0_0.5px_var(--p-window-edge),0_32px_80px_-12px_rgb(0_0_0/0.5),0_12px_24px_-8px_rgb(0_0_0/0.2)]"
      style={{
        fontFamily: macFontStack,
        backgroundImage: gradient ? "var(--p-gradient)" : undefined,
      }}
    >
      <div
        className={cn(
          "relative flex h-[38px] shrink-0 items-center pr-3 pl-[13px]",
          !seamless && "border-b border-(--p-surface-border) bg-(--p-surface-sunken)",
        )}
      >
        <div className="group/lights relative z-30 flex gap-2" aria-hidden>
          {trafficLights.map(({ fill, rim, path, stroke }) => (
            <span
              key={fill}
              className="grid size-3 place-items-center rounded-full"
              style={{ backgroundColor: fill, boxShadow: `inset 0 0 0 0.5px ${rim}` }}
            >
              <svg
                viewBox="0 0 12 12"
                className={cn(
                  "size-3 opacity-0 transition-opacity duration-150 group-hover/lights:opacity-100",
                  glyph,
                  stroke,
                )}
              >
                <path d={path} strokeLinecap="round" />
              </svg>
            </span>
          ))}
        </div>
        {titleBar ?? (
          <p className="absolute inset-x-24 truncate text-center text-[13px] text-(--p-text-muted)">
            {title}
          </p>
        )}
      </div>
      <div className="min-h-0 flex-1">{children}</div>
      <Lighting />
    </div>
  );
}

/**
 * Cinematic lighting over the whole window: a soft key light from the top
 * left, a vignette falling off toward the bottom right, and the 1px inner
 * highlight macOS draws on window edges. Strength depends on the mode (see
 * [data-mode] in globals.css).
 */
function Lighting() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 rounded-sm"
      style={{
        background: [
          "radial-gradient(70% 60% at 10% -10%, var(--p-key-light), transparent 70%)",
          "radial-gradient(150% 120% at 12% 0%, transparent 40%, var(--p-vignette) 100%)",
        ].join(", "),
        boxShadow: "inset 0 1px 0 0 var(--p-window-rim), inset 0 0 0 1px var(--p-window-inner)",
      }}
    />
  );
}
