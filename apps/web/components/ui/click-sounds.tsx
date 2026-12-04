"use client";

import { useEffect } from "react";
import { playClick, preloadClick, soundEnabled } from "@/lib/sound";

// Keyboard activation fires `click` too, so keyboard users hear it as well.
const TARGETS =
  'button, a[href], [role="button"], [role="radio"], [role="tab"], [role="switch"], summary, label';

export function ClickSounds() {
  useEffect(() => {
    preloadClick();
    const onClick = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest(TARGETS);
      if (!target || target.matches(":disabled, [aria-disabled='true']")) return;
      // The toggle plays its own sound when switching on.
      if (target.closest("[data-sound-toggle]")) return;
      if (soundEnabled()) void playClick();
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
