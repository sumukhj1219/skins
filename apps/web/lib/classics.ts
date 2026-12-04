import { themes, type ThemeMode, type ThemeTokens } from "@skins/themes";

export type ClassicBadge = {
  id: string;
  name: string;
};

// Colors shown as a strip in each theme's badge: the accent and the syntax
// colors the theme actually uses, without repeats. The theme's background is
// left out: with no outline on the strip, dark backgrounds would vanish into
// the page.
export type ThemeStrips = Record<string, Record<ThemeMode, string[]>>;

// Each color appears once: many themes reuse the accent for functions.
const strip = (v: ThemeTokens) => [
  ...new Set(
    [v.accent.base, v.syntax.keyword, v.syntax.string, v.syntax.function].map((c) =>
      c.toLowerCase(),
    ),
  ),
];

export const themeStrips: ThemeStrips = Object.fromEntries(
  themes.map((t) => [t.id, { dark: strip(t.variants.dark), light: strip(t.variants.light) }]),
);

export const classics: ClassicBadge[] = themes
  .filter((t) => t.category === "classic")
  .map((t) => ({ id: t.id, name: t.name }));
