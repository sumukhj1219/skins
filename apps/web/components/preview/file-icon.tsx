import type { SimpleIcon } from "simple-icons";
import { siCplusplus, siPython } from "simple-icons";
import { cn } from "@/lib/cn";

/**
 * File-type icons in the style of VS Code's default icon theme. They belong to
 * the icon theme, not the color theme, so their colors are fixed.
 */
const glyphs: Record<string, { text: string; color: string } | { icon: SimpleIcon; color: string }> = {
  ts: { text: "TS", color: "#519aba" },
  cs: { text: "C#", color: "#a074c4" },
  md: { text: "↓", color: "#519aba" },
  json: { text: "{}", color: "#cbcb41" },
  py: { icon: siPython, color: "#519aba" },
  cpp: { icon: siCplusplus, color: "#519aba" },
};

export function FileIcon({ name, className }: { name: string; className?: string }) {
  const glyph = glyphs[name.split(".").pop() ?? ""];
  if (!glyph) return null;
  if ("text" in glyph) {
    return (
      <span
        aria-hidden
        className={cn("w-4 shrink-0 text-center text-[9px]", className)}
        style={{ color: glyph.color }}
      >
        {glyph.text}
      </span>
    );
  }
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("size-3 shrink-0", className)}
      style={{ fill: glyph.color }}
    >
      <path d={glyph.icon.path} />
    </svg>
  );
}
