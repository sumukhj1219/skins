"use client";

import { CircleHalfIcon } from "@phosphor-icons/react";
import { navButton } from "@/components/ui/badge";
import { siteThemeKey } from "@/lib/site";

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
      <CircleHalfIcon
        size={18}
        weight="fill"
        className="transition-transform duration-500 ease-out-quint dark:rotate-180"
      />
    </button>
  );
}
