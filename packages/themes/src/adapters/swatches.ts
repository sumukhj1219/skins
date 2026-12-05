import type { Theme, ThemeMode, ThemeTokens } from "../schema.ts";
import type { TargetId } from "./index.ts";

/**
 * The colors a theme shows in each tool, for the site's color strips. Each
 * picks tokens the tool's file really uses, most visible first, so a strip
 * never shows a color the tool doesn't. `pnpm test` checks that every swatch
 * appears in that tool's generated file.
 */
const pick: Record<TargetId, (t: ThemeTokens) => string[]> = {
  // T3 Code derives its UI from the canvas and accent; error is set too.
  "t3-code": (t) => [t.surface.base, t.accent.base, t.status.error],
  // Claude Code draws on the terminal's background: accent (claude), the
  // auto-accept and merged color, permission prompts, and success.
  "claude-code": (t) => [t.accent.base, t.syntax.keyword, t.status.info, t.status.success],
  // Codex colors code blocks and diffs: syntax only.
  "codex-cli": (t) => [t.syntax.keyword, t.syntax.string, t.syntax.function, t.syntax.type],
  // Ghostty sets the window colors and the 16-color terminal palette.
  ghostty: (t) => [
    t.surface.base,
    t.text.primary,
    t.terminal.green,
    t.terminal.blue,
    t.terminal.magenta,
  ],
};

/** A theme's swatches for one tool, lowercase and without repeats. */
export const swatches = (theme: Theme, mode: ThemeMode, target: TargetId) => [
  ...new Set(pick[target](theme.variants[mode]).map((c) => c.toLowerCase())),
];
