"use client";

import { useSearchParams } from "next/navigation";

export type SelectionKey = "theme" | "mode" | "app" | "gradient";

/**
 * Updates one part of the preview selection in the URL. replaceState keeps
 * the page in place: Next.js syncs useSearchParams without a reload. null
 * removes it.
 */
export function select(key: SelectionKey, value: string | null) {
  const next = new URLSearchParams(window.location.search);
  if (value === null) next.delete(key);
  else next.set(key, value);
  window.history.replaceState(null, "", `?${next}`);
}

export function useSelectedTheme(themeIds: string[]) {
  const id = useSearchParams().get("theme");
  return id && themeIds.includes(id) ? id : themeIds[0];
}

export function useSelectedMode(): "dark" | "light" {
  return useSearchParams().get("mode") === "light" ? "light" : "dark";
}

/** The previewed tool; the first id (the first preview tab) by default. */
export function useSelectedApp<T extends string>(appIds: readonly T[]): T {
  const id = useSearchParams().get("app");
  return appIds.find((a) => a === id) ?? appIds[0];
}

/** Whether the gradient variant is on (T3 Code and Ghostty have one). */
export function useGradient() {
  return useSearchParams().get("gradient") === "1";
}
