"use client";

import { DropHalfBottomIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import type { ThemeMode } from "@skins/themes";
import { badgeVariants } from "@/components/ui/badge";
import { IconSwap } from "@/components/ui/icon-swap";
import { cn } from "@/lib/cn";

const control = (selected = false) => cn(badgeVariants({ selected }), "h-9 px-3");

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
      className={control()}
    >
      <IconSwap
        show={mode === "dark" ? "a" : "b"}
        a={<MoonIcon size={16} />}
        b={<SunIcon size={16} />}
      />
    </button>
  );
}

/** Switches the gradient variant on and off, for the tools that have one. */
export function GradientToggle({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      aria-pressed={on}
      aria-label="Gradient background"
      title={on ? "Use a solid background" : "Use a gradient background"}
      className={control(on)}
    >
      <DropHalfBottomIcon size={16} weight={on ? "fill" : "regular"} />
    </button>
  );
}
