"use client";

import { BrandBadges } from "@/components/brand-badges";
import { select, useSelectedMode, useSelectedTheme } from "@/components/preview/selection";
import type { ClassicBadge } from "@/lib/classics";

export function ThemeBadges({
  themeIds,
  classics,
}: {
  themeIds: string[];
  classics: ClassicBadge[];
}) {
  return (
    <BrandBadges
      themeIds={themeIds}
      classics={classics}
      mode={useSelectedMode()}
      selected={useSelectedTheme(themeIds)}
      onSelect={(id) => select("theme", id)}
    />
  );
}
