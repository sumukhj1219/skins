import { mix } from "../color.ts";
import { names, tokens, type Adapter } from "./types.ts";

/**
 * Claude Code custom theme: ~/.claude/themes/<slug>.json with a base preset
 * and color token overrides. See code.claude.com/docs/en/terminal-config.
 * Claude Code draws on the terminal's background, so only foreground-type
 * tokens and a few tinted backgrounds are set.
 */
export const claudeCode: Adapter = (theme, mode) => {
  const t = tokens(theme, mode);
  const { slug, title } = names(theme, mode);
  const base = t.surface.base;

  const overrides = {
    claude: t.accent.base,
    claudeShimmer: mix(t.accent.base, t.text.primary, 0.4),
    text: t.text.primary,
    inverseText: base,
    inactive: t.text.muted,
    subtle: t.text.subtle,
    suggestion: t.status.info,
    permission: t.status.info,
    remember: t.syntax.type,
    success: t.status.success,
    error: t.status.error,
    warning: t.status.warning,
    merged: t.syntax.keyword,
    promptBorder: t.text.subtle,
    planMode: t.status.info,
    autoAccept: t.syntax.keyword,
    bashBorder: t.syntax.storage,
    diffAdded: t.diff.addedBg,
    diffRemoved: t.diff.removedBg,
    diffAddedDimmed: mix(base, t.diff.addedBg, 0.5),
    diffRemovedDimmed: mix(base, t.diff.removedBg, 0.5),
    diffAddedWord: mix(t.diff.addedBg, t.diff.addedText, 0.35),
    diffRemovedWord: mix(t.diff.removedBg, t.diff.removedText, 0.35),
    userMessageBackground: t.surface.raised,
    bashMessageBackgroundColor: t.surface.raised,
    memoryBackgroundColor: t.surface.raised,
    selectionBg: t.surface.selection,
  };

  return {
    filename: `${slug}.json`,
    mimeType: "application/json",
    content: JSON.stringify({ name: title, base: mode, overrides }, null, 2) + "\n",
    install: {
      path: `~/.claude/themes/${slug}.json`,
      then: `run /theme in Claude Code and pick “${title}”`,
    },
  };
};
