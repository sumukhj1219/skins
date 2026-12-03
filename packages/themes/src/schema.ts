import { z } from "zod";

const color = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex color, like #1c1c1c");

const group = <K extends string>(keys: readonly K[]) =>
  z.strictObject(Object.fromEntries(keys.map((k) => [k, color])) as Record<K, typeof color>);

/** Every color a theme variant defines. Adapters map these to each tool. */
export const tokensSchema = z.strictObject({
  surface: group(["base", "raised", "sunken", "border", "hover", "selection"] as const),
  text: group(["primary", "muted", "subtle"] as const),
  accent: group(["base", "onAccent"] as const),
  status: group(["success", "warning", "error", "info"] as const),
  diff: group(["addedBg", "removedBg", "addedText", "removedText"] as const),
  syntax: group([
    "keyword",
    "storage",
    "string",
    "function",
    "type",
    "variable",
    "property",
    "number",
    "comment",
    "punctuation",
    "bracket1",
    "bracket2",
    "bracket3",
  ] as const),
  terminal: group([
    "black",
    "red",
    "green",
    "yellow",
    "blue",
    "magenta",
    "cyan",
    "white",
    "brightBlack",
    "brightRed",
    "brightGreen",
    "brightYellow",
    "brightBlue",
    "brightMagenta",
    "brightCyan",
    "brightWhite",
  ] as const),
});

/** One theme file: metadata plus a dark and a light variant. */
export const themeSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9-]+$/, "Use lowercase letters, digits and dashes"),
  name: z.string().min(1),
  /** The brand or theme this is inspired by. Themes are unofficial. */
  inspiredBy: z.string().min(1),
  /** brand: inspired by a company; classic: a well-known editor theme. */
  category: z.enum(["brand", "classic"]),
  variants: z.strictObject({ dark: tokensSchema, light: tokensSchema }),
});

export type ThemeTokens = z.infer<typeof tokensSchema>;
export type Theme = z.infer<typeof themeSchema>;
export type ThemeMode = keyof Theme["variants"];
