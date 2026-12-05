import { themes, type Theme, type ThemeMode } from "@skins/themes";
import { adapters, swatches, type TargetId } from "@skins/themes/adapters";

const targetIds = Object.keys(adapters) as TargetId[];

export type ClassicBadge = {
  id: string;
  name: string;
};

// Colors shown as a strip in each theme's badge, per tool: only colors that
// tool's theme file uses (see swatches in @skins/themes/adapters).
export type ThemeStrips = Record<string, Record<TargetId, Record<ThemeMode, string[]>>>;

const byTool = (theme: Theme) =>
  Object.fromEntries(
    targetIds.map((target) => [
      target,
      { dark: swatches(theme, "dark", target), light: swatches(theme, "light", target) },
    ]),
  ) as Record<TargetId, Record<ThemeMode, string[]>>;

export const themeStrips: ThemeStrips = Object.fromEntries(themes.map((t) => [t.id, byTool(t)]));

export const classics: ClassicBadge[] = themes
  .filter((t) => t.category === "classic")
  .map((t) => ({ id: t.id, name: t.name }));
