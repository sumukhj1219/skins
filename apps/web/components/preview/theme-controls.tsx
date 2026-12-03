"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import type { ThemeMode } from "@skins/themes";
import { badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

/**
 * One switch for the previewed theme's mode (not the site's). Shows the
 * current mode; clicking flips to the other.
 */
export function ModeToggle({
  mode,
  onChange,
}: {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}) {
  const next: ThemeMode = mode === "dark" ? "light" : "dark";
  const ModeIcon = mode === "dark" ? MoonIcon : SunIcon;
  return (
    <button
      type="button"
      onClick={() => onChange(next)}
      aria-label={`Switch preview to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={cn(badgeVariants(), "h-9 px-3")}
    >
      <ModeIcon size={16} />
    </button>
  );
}
