import type { CSSProperties } from "react";

/**
 * Colors a preview can use. This mirrors the PRD's theme groups (surfaces,
 * text, accent, diff, syntax, terminal) and will move to packages/themes once
 * the token schema exists.
 */
export type PreviewTheme = {
  surface: {
    base: string; // main editor / terminal background
    raised: string; // sidebars, title bars, cards
    sunken: string; // activity bar, panels, inputs
    border: string;
    hover: string;
    selection: string;
  };
  text: { primary: string; muted: string; subtle: string };
  accent: { base: string; onAccent: string };
  status: { success: string; warning: string; error: string; info: string };
  diff: {
    addedBg: string;
    removedBg: string;
    addedText: string;
    removedText: string;
  };
  syntax: {
    /** Control flow: import, export, await, if, return. */
    keyword: string;
    /** Declarations: type, async, function, const, =>. */
    storage: string;
    string: string;
    function: string;
    type: string;
    variable: string;
    property: string;
    number: string;
    comment: string;
    punctuation: string;
    /** Bracket pair colors by nesting depth. */
    bracket1: string;
    bracket2: string;
    bracket3: string;
  };
};

/** Placeholder until the real Supabase theme JSON exists (PRD milestone 1). */
export const supabaseDark: PreviewTheme = {
  surface: {
    base: "#1c1c1c",
    raised: "#212121",
    sunken: "#171717",
    border: "#2e2e2e",
    hover: "#2a2a2a",
    selection: "#2c3a33",
  },
  text: { primary: "#ededed", muted: "#a0a0a0", subtle: "#6b6b6b" },
  accent: { base: "#3ecf8e", onAccent: "#0f1f17" },
  status: {
    success: "#3ecf8e",
    warning: "#f1a10d",
    error: "#ff6369",
    info: "#52a8ff",
  },
  diff: {
    addedBg: "#1d3a2b",
    removedBg: "#3e1f22",
    addedText: "#6ee7b1",
    removedText: "#ff9592",
  },
  syntax: {
    keyword: "#bda4ff",
    storage: "#7ea6ff",
    string: "#ffcda1",
    function: "#3ecf8e",
    type: "#7ee0f2",
    variable: "#ededed",
    property: "#a0c4ff",
    number: "#ffcda1",
    comment: "#6b6b6b",
    punctuation: "#a0a0a0",
    bracket1: "#ffd479",
    bracket2: "#e58fe0",
    bracket3: "#7ea6ff",
  },
};

/**
 * Flattens a theme into CSS variables (--p-surface-base, --p-syntax-keyword,
 * ...). Previews only use these variables, so theme colors never leak into
 * the site's own design system.
 */
export function themeVars(theme: PreviewTheme): CSSProperties {
  const vars: Record<string, string> = {};
  for (const [group, values] of Object.entries(theme)) {
    for (const [name, value] of Object.entries(values as Record<string, string>)) {
      vars[`--p-${group}-${name}`] = value;
    }
  }
  return vars as CSSProperties;
}
