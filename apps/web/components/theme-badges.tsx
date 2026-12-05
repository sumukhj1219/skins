"use client";

import { BrandBadges } from "@/components/brand-badges";
import { adapters, type TargetId } from "@skins/themes/adapters";
import {
  select,
  useSelectedApp,
  useSelectedMode,
  useSelectedTheme,
} from "@/components/preview/selection";
import type { ClassicBadge, ThemeStrips } from "@/lib/classics";

export function ThemeBadges({
  themeIds,
  classics,
  strips,
}: {
  themeIds: string[];
  classics: ClassicBadge[];
  strips: ThemeStrips;
}) {
  return (
    <BrandBadges
      themeIds={themeIds}
      classics={classics}
      strips={strips}
      mode={useSelectedMode()}
      target={useSelectedApp(Object.keys(adapters) as TargetId[])}
      selected={useSelectedTheme(themeIds)}
      onSelect={(id) => select("theme", id)}
    />
  );
}
