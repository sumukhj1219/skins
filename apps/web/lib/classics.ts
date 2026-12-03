import { themes, type ThemeMode } from "@skins/themes";

export type ClassicBadge = {
  id: string;
  name: string;
  swatch: Record<ThemeMode, [background: string, accent: string]>;
};

export const classics: ClassicBadge[] = themes
  .filter((t) => t.category === "classic")
  .map((t) => ({
    id: t.id,
    name: t.name,
    swatch: {
      dark: [t.variants.dark.surface.base, t.variants.dark.accent.base],
      light: [t.variants.light.surface.base, t.variants.light.accent.base],
    },
  }));
