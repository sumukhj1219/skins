import { claudeCode } from "./claude-code.ts";
import { codexCli } from "./codex-cli.ts";
import { ghostty } from "./ghostty.ts";
import { t3Code } from "./t3-code.ts";
import type { Adapter } from "./types.ts";

export type { Adapter, AdapterOptions, ThemeFile } from "./types.ts";
export { swatches } from "./swatches.ts";

// In the site's preview tab order; the first is the default tool.
export const adapters = {
  "t3-code": t3Code,
  "claude-code": claudeCode,
  ghostty,
  "codex-cli": codexCli,
} satisfies Record<string, Adapter>;

export type TargetId = keyof typeof adapters;

/** Own keys only: `in` would also accept inherited names like "constructor". */
/** The tools whose themes can have a gradient background. */
export const gradientTargets: readonly TargetId[] = ["t3-code", "ghostty"];

export const isTarget = (id: string): id is TargetId => Object.hasOwn(adapters, id);
