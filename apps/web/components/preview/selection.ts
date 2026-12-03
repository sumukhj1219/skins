"use client";

import { useSearchParams } from "next/navigation";

export type SelectionKey = "theme" | "mode" | "app";

/**
 * Updates one part of the preview selection in the URL. replaceState keeps
 * the page in place: Next.js syncs useSearchParams without a reload.
 */
export function select(key: SelectionKey, value: string) {
  const next = new URLSearchParams(window.location.search);
  next.set(key, value);
  window.history.replaceState(null, "", `?${next}`);
}

/** The selected theme id from the URL, or the fallback if it isn't valid. */
export function useSelectedTheme(themeIds: string[]) {
  const id = useSearchParams().get("theme");
  return id && themeIds.includes(id) ? id : themeIds[0];
}

/** The selected preview mode from the URL; dark unless it says light. */
export function useSelectedMode(): "dark" | "light" {
  return useSearchParams().get("mode") === "light" ? "light" : "dark";
}
