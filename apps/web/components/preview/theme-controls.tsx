"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import type { ThemeMode } from "@skins/themes";
import { badgeVariants } from "@/components/ui/badge";
import { IconSwap } from "@/components/ui/icon-swap";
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
  return (
    <button
      type="button"
      onClick={() => onChange(next)}
      aria-label={`Switch preview to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={cn(badgeVariants(), "h-9 px-3")}
    >
      <IconSwap
        show={mode === "dark" ? "a" : "b"}
        a={<MoonIcon size={16} />}
        b={<SunIcon size={16} />}
      />
    </button>
  );
}
