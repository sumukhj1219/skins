import { names, tokens, type Adapter } from "./types.ts";

/** The 16 ANSI colors in palette order (0–15). */
const ansi = [
  "black", "red", "green", "yellow", "blue", "magenta", "cyan", "white",
  "brightBlack", "brightRed", "brightGreen", "brightYellow",
  "brightBlue", "brightMagenta", "brightCyan", "brightWhite",
] as const;

/**
 * Ghostty theme file: plain `key = value` config lines, saved under
 * ~/.config/ghostty/themes/. See ghostty.org/docs/features/theme.
 */
export const ghostty: Adapter = (theme, mode) => {
  const t = tokens(theme, mode);
  const { slug } = names(theme, mode);
  const lines = [
    `# ${theme.name} (${mode}) by Skins. Unofficial, inspired by ${theme.inspiredBy}.`,
    ...ansi.map((name, i) => `palette = ${i}=${t.terminal[name]}`),
    `background = ${t.surface.base}`,
    `foreground = ${t.text.primary}`,
    `cursor-color = ${t.text.primary}`,
    `cursor-text = ${t.surface.base}`,
    `selection-background = ${t.surface.selection}`,
    `selection-foreground = ${t.text.primary}`,
  ];
  return {
    filename: slug,
    // No extension, and a generic type so browsers don't append .txt.
    mimeType: "application/octet-stream",
    content: lines.join("\n") + "\n",
    install: {
      path: `~/.config/ghostty/themes/${slug}`,
      then: `set theme = ${slug} in your Ghostty config`,
    },
  };
};
