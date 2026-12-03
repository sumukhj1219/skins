import type { Theme, ThemeMode, ThemeTokens } from "../schema.ts";

/** A theme converted for one tool, plus how to install it. */
export type ThemeFile = {
  filename: string;
  content: string;
  mimeType: string;
  install: {
    /** Where to save the file, if the tool reads it from disk. */
    path?: string;
    /** What to do after saving (or instead, e.g. importing in a UI). */
    then: string;
  };
};

export type Adapter = (theme: Theme, mode: ThemeMode) => ThemeFile;

/** Shared naming: "skins-dracula-dark" and "Skins Dracula Dark". */
export function names(theme: Theme, mode: ThemeMode) {
  const label = mode === "dark" ? "Dark" : "Light";
  return { slug: `skins-${theme.id}-${mode}`, title: `Skins ${theme.name} ${label}` };
}

export const tokens = (theme: Theme, mode: ThemeMode): ThemeTokens => theme.variants[mode];
