import { claudeCode } from "./claude-code.ts";
import { codexCli } from "./codex-cli.ts";
import { ghostty } from "./ghostty.ts";
import { t3Code } from "./t3-code.ts";
import type { Adapter } from "./types.ts";

export type { Adapter, ThemeFile } from "./types.ts";

/** Converters from a Skins theme to each tool's own theme file. */
export const adapters = {
  "t3-code": t3Code,
  "claude-code": claudeCode,
  ghostty,
  "codex-cli": codexCli,
} satisfies Record<string, Adapter>;

export type TargetId = keyof typeof adapters;

export const isTarget = (id: string): id is TargetId => id in adapters;
