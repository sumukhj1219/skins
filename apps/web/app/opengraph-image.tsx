import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { siClaudecode, siGhostty } from "simple-icons";
import { LogoMarkOg } from "@/components/logo-mark-og";
import { siteName } from "@/lib/site";
import { siteColors } from "@/lib/site-colors";

export const alt = "Skins: Themes for Claude Code, Codex CLI, T3 Code and Ghostty";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// A step lighter than the "Themes for" label, so the tools read first.
const iconColor = "#6b6b6a";

/**
 * Optical sizing for a row of differently shaped marks. Each icon is cropped
 * to the bounds of what it actually draws (measured once in a browser), then
 * scaled so every mark covers the same area, not the same box: the wide
 * Claude Code mascot gets shorter, the tall Ghostty ghost taller. `weight`
 * nudges marks that are mostly open space (the OpenAI knot) up a touch.
 */
const AREA = 40 * 40;

type Mark = { name: string; path: string; box: [x: number, y: number, w: number, h: number]; weight?: number };

const OPENAI_PATH =
  "M224.32,114.24a56,56,0,0,0-60.07-76.57A56,56,0,0,0,67.93,51.44a56,56,0,0,0-36.25,90.32A56,56,0,0,0,69,217,56.39,56.39,0,0,0,83.59,219a55.75,55.75,0,0,0,8.17-.61,56,56,0,0,0,96.31-13.78,56,56,0,0,0,36.25-90.32Zm-80.32,23-16,9.24-16-9.24V118.76l16-9.24,16,9.24Zm38.85-82.81a40,40,0,0,1,28.56,48c-.95-.63-1.91-1.24-2.91-1.81L164,74.88a8,8,0,0,0-8,0l-44,25.41V81.81l40.5-23.38A39.76,39.76,0,0,1,182.85,54.43Zm-142,32.5A39.75,39.75,0,0,1,64.12,68.57C64.05,69.71,64,70.85,64,72v51.38a8,8,0,0,0,4,6.93l44,25.4L96,165,55.5,141.57A40,40,0,0,1,40.86,86.93ZM136,224a39.79,39.79,0,0,1-27.52-10.95c1-.51,2-1.05,3-1.63L156,185.73a8,8,0,0,0,4-6.92V128l16,9.24V184A40,40,0,0,1,136,224Z";

const marks: Mark[] = [
  { name: "Claude Code", path: siClaudecode.path, box: [0, 4.5, 24, 15] },
  // Phosphor's OpenAI logo (fill weight) stands in for Codex CLI, as in the preview.
  { name: "Codex CLI", path: OPENAI_PATH, box: [19.525, 16.011, 216.951, 224.027], weight: 1.06 },
  { name: "Ghostty", path: siGhostty.path, box: [2.4, 0, 19.2, 24] },
];

function markSize([, , w, h]: Mark["box"], weight = 1) {
  const height = Math.sqrt((AREA * weight * weight * h) / w);
  return { width: (height * w) / h, height };
}

function CroppedMark({ mark }: { mark: Mark }) {
  const { width, height } = markSize(mark.box, mark.weight);
  return (
    <svg width={width} height={height} viewBox={mark.box.join(" ")}>
      <path d={mark.path} fill={iconColor} />
    </svg>
  );
}

// T3 Code has no published icon: a solid tile with the letters knocked out, so
// it carries the same weight as the filled marks. Squares read large, so it's
// a little under the shared area.
function T3Mark() {
  const side = Math.sqrt(AREA) * 0.94;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: side,
        height: side,
        borderRadius: side * 0.24,
        background: iconColor,
        color: siteColors.background,
        fontSize: side * 0.46,
        fontWeight: 700,
        letterSpacing: -1,
      }}
    >
      T3
    </div>
  );
}

// The tools Skins makes themes for, in the order the site lists them.
const tools: { name: string; node: ReactNode }[] = [
  { name: "Claude Code", node: <CroppedMark mark={marks[0]} /> },
  { name: "Codex CLI", node: <CroppedMark mark={marks[1]} /> },
  { name: "T3 Code", node: <T3Mark /> },
  { name: "Ghostty", node: <CroppedMark mark={marks[2]} /> },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: siteColors.background,
          color: siteColors.foreground,
        }}
      >
        {/* Top left: the lockup. */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 22 }}>
          <LogoMarkOg height={62} />
          <div style={{ display: "flex", fontSize: 88, lineHeight: 0.8, letterSpacing: -3 }}>
            {siteName}
          </div>
        </div>

        {/* Bottom left: what it's for. */}
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ display: "flex", fontSize: 34, color: siteColors.muted }}>Themes for</div>
          {tools.map((tool) => (
            <div key={tool.name} style={{ display: "flex", alignItems: "center" }}>
              {tool.node}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
