"use client";

import { CircleHalfIcon } from "@phosphor-icons/react";
import { navButton } from "@/components/ui/nav-button";
import { siteThemeKey } from "@/lib/site";

/** Switches the site between light and dark and remembers the choice. */
export function SiteThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(siteThemeKey, dark ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={navButton({ square: true })}
    >
      <CircleHalfIcon size={18} weight="fill" />
    </button>
  );
}
