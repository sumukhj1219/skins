"use client";

import { BrandBadges } from "@/components/brand-badges";
import { select, useSelectedMode, useSelectedTheme } from "@/components/preview/selection";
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
      selected={useSelectedTheme(themeIds)}
      onSelect={(id) => select("theme", id)}
    />
  );
}
