const themeLine = /^\s*theme\s*=/;

/**
 * Points a Ghostty config at a theme. Ghostty uses the last `theme =` line, so
 * that one is replaced; with none, a line is appended. Everything else in the
 * file is left as it was.
 */
export function setTheme(config: string, value: string): string {
  const lines = config.split("\n");
  const last = lines.findLastIndex((line) => themeLine.test(line));
  if (last !== -1) {
    lines[last] = `theme = ${value}`;
    return lines.join("\n");
  }
  const sep = config === "" || config.endsWith("\n") ? "" : "\n";
  return `${config}${sep}theme = ${value}\n`;
}

/** Removes `theme =` lines that use a Skins theme with the given id. */
export function unsetTheme(config: string, theme: string): string {
  const uses = new RegExp(`skins-${theme}-(dark|light)\\b`);
  return config
    .split("\n")
    .filter((line) => !(themeLine.test(line) && uses.test(line)))
    .join("\n");
}

/** The theme value: one theme, or a light/dark pair that follows the system. */
export const themeValue = (light: string | undefined, dark: string | undefined) =>
  light && dark ? `light:${light},dark:${dark}` : (light ?? dark ?? "");
