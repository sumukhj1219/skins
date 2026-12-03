import type { CSSProperties } from "react";
import type { ThemeTokens } from "@skins/themes";

/**
 * Flattens theme tokens into CSS variables (--p-surface-base,
 * --p-syntax-keyword, ...). Previews only read these variables, so theme colors
 * never leak into the site's own design system, and switching themes is just a
 * style change.
 */
export function themeVars(tokens: ThemeTokens): CSSProperties {
  const vars: Record<string, string> = {};
  for (const [group, values] of Object.entries(tokens)) {
    for (const [name, value] of Object.entries(values as Record<string, string>)) {
      vars[`--p-${group}-${name}`] = value;
    }
  }
  return vars as CSSProperties;
}
