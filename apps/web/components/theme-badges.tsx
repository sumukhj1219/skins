"use client";

import { BrandBadges } from "@/components/brand-badges";
import {
  select,
  useSelectedApp,
  useSelectedMode,
  useSelectedTheme,
} from "@/components/preview/selection";
import type { ClassicBadge, ThemeStrips } from "@/lib/classics";
import { siteTools } from "@/lib/site";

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
      target={useSelectedApp(siteTools)}
      selected={useSelectedTheme(themeIds)}
      onSelect={(id) => select("theme", id)}
    />
  );
}
