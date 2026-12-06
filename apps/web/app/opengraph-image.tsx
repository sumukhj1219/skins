import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { siGhostty } from "simple-icons";
import { LogoMarkOg } from "@/components/logo-mark-og";
import { siteName } from "@/lib/site";
import { siteColors } from "@/lib/site-colors";

export const alt = "Skins: Themes for T3 Code and Ghostty";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// A step lighter than the "Themes for" label, so the tools read first.
const iconColor = "#6b6b6a";

/**
 * Optical sizing: each icon is cropped to its drawn bounds (measured in a
 * browser) and scaled to cover the same area, not the same box. `weight`
 * nudges up marks that are mostly open space.
 */
const AREA = 40 * 40;

type Mark = {
  name: string;
  path: string;
  box: [x: number, y: number, w: number, h: number];
  weight?: number;
};

const marks: Mark[] = [{ name: "Ghostty", path: siGhostty.path, box: [2.4, 0, 19.2, 24] }];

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

// T3 Code has no published icon. Squares read large, so the tile is a little
// under the shared area.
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

const tools: { name: string; node: ReactNode }[] = [
  { name: "T3 Code", node: <T3Mark /> },
  { name: "Ghostty", node: <CroppedMark mark={marks[0]} /> },
];

export default function OpengraphImage() {
  return new ImageResponse(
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
      <div style={{ display: "flex", alignItems: "flex-end", gap: 22 }}>
        <LogoMarkOg height={62} />
        <div style={{ display: "flex", fontSize: 88, lineHeight: 0.8, letterSpacing: -3 }}>
          {siteName}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ display: "flex", fontSize: 34, color: siteColors.muted }}>Themes for</div>
        {tools.map((tool) => (
          <div key={tool.name} style={{ display: "flex", alignItems: "center" }}>
            {tool.node}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
