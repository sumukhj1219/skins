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
  /** A file the theme needs beside it: Ghostty's gradient background image. */
  image?: { filename: string; mimeType: string; bytes: () => Uint8Array<ArrayBuffer> };
};

export type AdapterOptions = {
  /** The gradient variant; only tools in `gradientTargets` have one. */
  gradient?: boolean;
};

export type Adapter = (theme: Theme, mode: ThemeMode, options?: AdapterOptions) => ThemeFile;

export function names(theme: Theme, mode: ThemeMode, gradient = false) {
  const label = mode === "dark" ? "Dark" : "Light";
  return {
    slug: `skins-${theme.id}-${mode}${gradient ? "-gradient" : ""}`,
    title: `Skins ${theme.name} ${label}${gradient ? " Gradient" : ""}`,
  };
}

export const tokens = (theme: Theme, mode: ThemeMode): ThemeTokens => theme.variants[mode];
