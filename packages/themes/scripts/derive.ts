/**
 * Derives full dark and light themes from a few brand seeds, then writes them
 * to themes/<id>.json. Every text color is nudged until it passes WCAG AA, so
 * the output always passes `pnpm check`.
 *
 * Brand themes are derived from one seed color; classic themes (Dracula,
 * Nord, ...) from their published palettes.
 *
 * The JSON files are the source of truth: edit them by hand freely. Re-running
 * this script overwrites the themes listed in `seeds` and `classics` below
 * (not the hand-made Supabase, Vercel and Claude themes).
 *
 *   node scripts/derive.ts
 */
import { writeFileSync } from "node:fs";
import { mix } from "../src/color.ts";
import { AA_BODY, contrast } from "../src/contrast.ts";
import type { Theme, ThemeTokens } from "../src/schema.ts";

type Seed = {
  id: string;
  name: string;
  /** The brand's signature color. */
  accent: string;
  /** Monochrome brands (black and white logos) get a white/black accent. */
  mono?: boolean;
  /** Override the generated editor backgrounds. */
  darkBase?: string;
  lightBase?: string;
};

const seeds: Seed[] = [
  { id: "github", name: "GitHub", accent: "#2f81f7", darkBase: "#0d1117", lightBase: "#ffffff" },
  { id: "cloudflare", name: "Cloudflare", accent: "#f38020" },
  { id: "netlify", name: "Netlify", accent: "#05bdba", darkBase: "#0e1e25" },
  { id: "railway", name: "Railway", accent: "#853bce", darkBase: "#13111c" },
  { id: "stripe", name: "Stripe", accent: "#635bff", darkBase: "#0a2540" },
  { id: "tailwind", name: "Tailwind CSS", accent: "#38bdf8", darkBase: "#0f172a" },
  { id: "prisma", name: "Prisma", accent: "#5a67d8", darkBase: "#0c1222" },
  { id: "neon", name: "Neon", accent: "#34d59a", darkBase: "#0c0d0d" },
  { id: "planetscale", name: "PlanetScale", accent: "#f35815", darkBase: "#000000" },
  { id: "mongodb", name: "MongoDB", accent: "#00ed64", darkBase: "#001e2b" },
  { id: "bun", name: "Bun", accent: "#fbf0df", darkBase: "#14151a" },
  { id: "astro", name: "Astro", accent: "#bc52ee", darkBase: "#17191e" },
  { id: "warp", name: "Warp", accent: "#01a4ff", darkBase: "#000000" },
];

// --- OKLCH <-> sRGB ---------------------------------------------------------

type Lch = { l: number; c: number; h: number };

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

function hexToLch(hex: string): Lch {
  const [r, g, b] = [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l_ = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m_ = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s_ = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  return { l: L, c: Math.hypot(A, B), h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 };
}

function lchToRgb({ l, c, h }: Lch) {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ];
}

/** OKLCH to hex, reducing chroma until the color fits in sRGB. */
function lch(l: number, c: number, h: number): string {
  let color = { l: Math.min(Math.max(l, 0), 1), c, h };
  while (lchToRgb(color).some((v) => v < -0.0001 || v > 1.0001) && color.c > 0) {
    color = { ...color, c: Math.max(color.c - 0.005, 0) };
  }
  return (
    "#" +
    lchToRgb(color)
      .map((v) => Math.round(Math.min(Math.max(toGamma(Math.min(Math.max(v, 0), 1)), 0), 1) * 255))
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

const shift = (hex: string, dl: number) => {
  const { l, c, h } = hexToLch(hex);
  return lch(l + dl, c, h);
};

/**
 * Moves a color's lightness away from the backgrounds (lighter in dark mode,
 * darker in light mode) until it reaches `min` contrast against all of them.
 */
function readable(hex: string, backgrounds: string[], dark: boolean, min = AA_BODY + 0.1) {
  let { l, c, h } = hexToLch(hex);
  let out = hex;
  for (let i = 0; i < 100 && backgrounds.some((bg) => contrast(out, bg) < min); i++) {
    l += dark ? 0.01 : -0.01;
    out = lch(l, c, h);
  }
  return out;
}

// --- Derivation -------------------------------------------------------------

/** Syntax roles as hue offsets from the brand hue, so each theme feels related. */
const syntaxHues = {
  keyword: 300,
  storage: 230,
  string: 110,
  function: 0,
  type: 180,
  property: 260,
  number: 40,
  bracket1: 75,
  bracket2: 320,
  bracket3: 210,
} as const;

/** Fixed hues for meaning that shouldn't change with the brand. */
const hues = { red: 25, green: 150, yellow: 85, blue: 255, magenta: 320, cyan: 200 };

function variant(seed: Seed, dark: boolean): ThemeTokens {
  const brand = hexToLch(seed.accent);
  const tint = seed.mono ? 0 : 0.012;
  const h = brand.h;

  const base = dark
    ? (seed.darkBase ?? lch(0.19, tint, h))
    : (seed.lightBase ?? lch(0.985, tint * 0.5, h));
  const b = hexToLch(base);
  const at = (dl: number, dc = 0) => lch(b.l + dl, Math.max(b.c + dc, 0), b.h || h);
  const surface = dark
    ? {
        base,
        raised: at(0.035),
        sunken: at(-0.03),
        border: at(0.1),
        hover: at(0.06),
        selection: lch(b.l + 0.12, seed.mono ? 0 : 0.06, h),
      }
    : {
        base,
        raised: at(-0.012),
        sunken: at(-0.03),
        border: at(-0.1),
        hover: at(-0.045),
        selection: lch(0.9, seed.mono ? 0 : 0.05, h),
      };
  const backgrounds = [surface.base, surface.raised, surface.sunken];

  const text = {
    primary: readable(lch(dark ? 0.93 : 0.22, tint, h), backgrounds, dark),
    muted: readable(lch(dark ? 0.72 : 0.48, tint, h), backgrounds, dark),
    subtle: lch(dark ? 0.55 : 0.65, tint, h),
  };

  // Accent: the brand color, kept visible on the background (3:1 for UI).
  let accentBase = seed.mono ? (dark ? text.primary : lch(0.22, 0, 0)) : seed.accent;
  accentBase = readable(accentBase, [surface.base], dark, 3);
  const onAccent = [lch(0.15, 0.02, h), "#ffffff"].sort(
    (x, y) => contrast(y, accentBase) - contrast(x, accentBase),
  )[0];
  if (contrast(onAccent, accentBase) < AA_BODY + 0.1) {
    accentBase = readable(accentBase, [onAccent], onAccent !== "#ffffff");
  }

  // Colored text: one lightness per mode, then nudged to pass AA.
  const ink = (hue: number, c = 0.14) =>
    readable(lch(dark ? 0.78 : 0.5, seed.mono ? c * 0.9 : c, hue), backgrounds, dark);
  const brandHue = seed.mono ? 250 : h;

  const status = {
    success: ink(hues.green),
    warning: ink(hues.yellow),
    error: ink(hues.red),
    info: ink(hues.blue),
  };

  const diffBg = (hue: number) => lch(dark ? b.l + 0.08 : 0.94, dark ? 0.05 : 0.04, hue);
  const addedBg = diffBg(hues.green);
  const removedBg = diffBg(hues.red);
  const diff = {
    addedBg,
    removedBg,
    addedText: readable(lch(dark ? 0.82 : 0.42, 0.13, hues.green), [addedBg], dark),
    removedText: readable(lch(dark ? 0.82 : 0.42, 0.13, hues.red), [removedBg], dark),
  };

  const syntax = {
    ...Object.fromEntries(
      Object.entries(syntaxHues).map(([role, offset]) => [role, ink((brandHue + offset) % 360)]),
    ),
    variable: text.primary,
    comment: readable(lch(dark ? 0.62 : 0.55, tint, h), backgrounds, dark),
    punctuation: text.muted,
  } as ThemeTokens["syntax"];

  const ansi = (hue: number, bright: boolean) =>
    lch(dark ? (bright ? 0.84 : 0.72) : bright ? 0.6 : 0.5, bright ? 0.12 : 0.15, hue);
  const terminal = {
    black: dark ? surface.sunken : text.primary,
    red: ansi(hues.red, false),
    green: ansi(hues.green, false),
    yellow: ansi(hues.yellow, false),
    blue: ansi(hues.blue, false),
    magenta: ansi(hues.magenta, false),
    cyan: ansi(hues.cyan, false),
    white: dark ? text.primary : surface.border,
    brightBlack: text.subtle,
    brightRed: ansi(hues.red, true),
    brightGreen: ansi(hues.green, true),
    brightYellow: ansi(hues.yellow, true),
    brightBlue: ansi(hues.blue, true),
    brightMagenta: ansi(hues.magenta, true),
    brightCyan: ansi(hues.cyan, true),
    brightWhite: dark ? "#ffffff" : surface.base,
  };

  return {
    surface,
    text,
    accent: { base: accentBase, onAccent },
    status,
    diff,
    syntax,
    terminal,
  };
}

// --- Classic themes from their published palettes ---------------------------

type Role = keyof ThemeTokens["syntax"];

/** A classic theme's palette for one mode. Optional fields are derived. */
type Palette = {
  bg: string;
  raised?: string;
  sunken?: string;
  selection?: string;
  fg: string;
  muted?: string;
  comment: string;
  accent: string;
  red: string;
  orange: string;
  yellow: string;
  green: string;
  cyan: string;
  blue: string;
  purple: string;
  /** Syntax roles: a palette key (e.g. "pink") or a hex color. */
  syntax: Partial<Record<Role, string>>;
};

type PaletteSeed = { id: string; name: string; dark: Palette; light: Palette };

/** One Dark-style defaults; each palette overrides what its theme does differently. */
const defaultSyntax: Record<Role, string> = {
  keyword: "purple",
  storage: "purple",
  string: "green",
  function: "blue",
  type: "yellow",
  variable: "fg",
  property: "red",
  number: "orange",
  comment: "comment",
  punctuation: "muted",
  bracket1: "yellow",
  bracket2: "purple",
  bracket3: "blue",
};

function fromPalette(p: Palette, dark: boolean): ThemeTokens {
  const surface = {
    base: p.bg,
    raised: p.raised ?? shift(p.bg, dark ? 0.03 : -0.015),
    sunken: p.sunken ?? shift(p.bg, dark ? -0.03 : -0.035),
    border: shift(p.bg, dark ? 0.1 : -0.1),
    hover: shift(p.bg, dark ? 0.05 : -0.04),
    selection: p.selection ?? mix(p.bg, p.accent, dark ? 0.25 : 0.18),
  };
  const backgrounds = [surface.base, surface.raised, surface.sunken];
  const fix = (hex: string) => readable(hex, backgrounds, dark);

  const text = {
    primary: fix(p.fg),
    muted: fix(p.muted ?? mix(p.fg, p.bg, 0.3)),
    subtle: mix(p.fg, p.bg, 0.55),
  };
  const { syntax: roles, ...colors } = p;
  const named: Record<string, string | undefined> = {
    ...colors,
    fg: text.primary,
    muted: text.muted,
  };
  const syntax = Object.fromEntries(
    (Object.keys(defaultSyntax) as Role[]).map((role) => {
      const ref = roles[role] ?? defaultSyntax[role];
      return [role, fix(ref.startsWith("#") ? ref : named[ref]!)];
    }),
  ) as ThemeTokens["syntax"];

  // Accent stays as published; only the text drawn on it is chosen for contrast.
  const onAccent = [p.bg, dark ? "#000000" : "#ffffff", dark ? "#ffffff" : "#000000"].sort(
    (x, y) => contrast(y, p.accent) - contrast(x, p.accent),
  )[0];

  const addedBg = mix(p.bg, p.green, dark ? 0.2 : 0.16);
  const removedBg = mix(p.bg, p.red, dark ? 0.2 : 0.16);
  // Brighter by mixing toward white/black: keeps the hue, and pale colors
  // (Dracula's yellow) don't clip to pure white the way a lightness shift does.
  const bright = (hex: string) => mix(hex, dark ? "#ffffff" : "#000000", dark ? 0.25 : 0.15);

  return {
    surface,
    text,
    accent: { base: p.accent, onAccent },
    status: { success: fix(p.green), warning: fix(p.yellow), error: fix(p.red), info: fix(p.blue) },
    diff: {
      addedBg,
      removedBg,
      addedText: readable(p.green, [addedBg], dark),
      removedText: readable(p.red, [removedBg], dark),
    },
    syntax,
    terminal: {
      black: dark ? surface.sunken : text.primary,
      red: p.red,
      green: p.green,
      yellow: p.yellow,
      blue: p.blue,
      magenta: p.purple,
      cyan: p.cyan,
      white: dark ? text.primary : surface.sunken,
      brightBlack: text.subtle,
      brightRed: bright(p.red),
      brightGreen: bright(p.green),
      brightYellow: bright(p.yellow),
      brightBlue: bright(p.blue),
      brightMagenta: bright(p.purple),
      brightCyan: bright(p.cyan),
      brightWhite: dark ? "#ffffff" : surface.base,
    },
  };
}

const gray = (v: string) => ({
  red: v,
  orange: v,
  yellow: v,
  green: v,
  cyan: v,
  blue: v,
  purple: v,
});

const classics: PaletteSeed[] = [
  {
    id: "vesper",
    name: "Vesper",
    dark: {
      bg: "#101010",
      raised: "#161616",
      sunken: "#0b0b0b",
      selection: "#2a2a2a",
      fg: "#ffffff",
      muted: "#a0a0a0",
      comment: "#8b8b8b",
      accent: "#ffc799",
      red: "#ff8080",
      orange: "#ffc799",
      yellow: "#ffc799",
      green: "#99ffe4",
      cyan: "#99ffe4",
      blue: "#a0a0a0",
      purple: "#a0a0a0",
      syntax: {
        keyword: "#a0a0a0",
        storage: "#a0a0a0",
        string: "#99ffe4",
        function: "#ffc799",
        type: "#ffc799",
        property: "fg",
        number: "#ffc799",
        bracket1: "fg",
        bracket2: "fg",
        bracket3: "fg",
      },
    },
    light: {
      bg: "#fafaf8",
      selection: "#eaeae6",
      fg: "#101010",
      muted: "#5c5c5c",
      comment: "#737373",
      accent: "#ffc799",
      red: "#c0392b",
      orange: "#a3561a",
      yellow: "#a3561a",
      green: "#0f7c66",
      cyan: "#0f7c66",
      blue: "#5c5c5c",
      purple: "#5c5c5c",
      syntax: {
        keyword: "#5c5c5c",
        storage: "#5c5c5c",
        string: "#0f7c66",
        function: "#a3561a",
        type: "#a3561a",
        property: "fg",
        number: "#a3561a",
        bracket1: "fg",
        bracket2: "fg",
        bracket3: "fg",
      },
    },
  },
  {
    id: "noir",
    name: "Noir",
    dark: {
      bg: "#000000",
      raised: "#0d0d0d",
      sunken: "#000000",
      selection: "#262626",
      fg: "#ffffff",
      muted: "#a3a3a3",
      comment: "#7c7c7c",
      accent: "#ffffff",
      ...gray("#d4d4d4"),
      // Still grayscale: added lines read lighter than removed ones.
      green: "#f0f0f0",
      red: "#8a8a8a",
      syntax: {
        keyword: "#a3a3a3",
        storage: "#a3a3a3",
        string: "#d4d4d4",
        function: "#ffffff",
        type: "#e5e5e5",
        property: "#d4d4d4",
        number: "#ffffff",
        bracket1: "#a3a3a3",
        bracket2: "#a3a3a3",
        bracket3: "#a3a3a3",
      },
    },
    light: {
      bg: "#ffffff",
      raised: "#f5f5f5",
      sunken: "#ededed",
      selection: "#e0e0e0",
      fg: "#000000",
      muted: "#525252",
      comment: "#6b6b6b",
      accent: "#000000",
      ...gray("#404040"),
      green: "#1a1a1a",
      red: "#8a8a8a",
      syntax: {
        keyword: "#525252",
        storage: "#525252",
        string: "#404040",
        function: "#000000",
        type: "#262626",
        property: "#404040",
        number: "#000000",
        bracket1: "#525252",
        bracket2: "#525252",
        bracket3: "#525252",
      },
    },
  },
  {
    id: "dracula",
    name: "Dracula",
    dark: {
      bg: "#282a36",
      raised: "#21222c",
      sunken: "#191a21",
      selection: "#44475a",
      fg: "#f8f8f2",
      comment: "#6272a4",
      accent: "#bd93f9",
      red: "#ff5555",
      orange: "#ffb86c",
      yellow: "#f1fa8c",
      green: "#50fa7b",
      cyan: "#8be9fd",
      blue: "#8be9fd",
      purple: "#bd93f9",
      syntax: {
        keyword: "#ff79c6",
        storage: "#ff79c6",
        string: "yellow",
        function: "green",
        type: "cyan",
        property: "fg",
        number: "purple",
        bracket1: "fg",
        bracket2: "fg",
        bracket3: "fg",
      },
    },
    light: {
      bg: "#fffbeb",
      raised: "#f5f1e1",
      sunken: "#ece8d8",
      selection: "#cfcfde",
      fg: "#1f1f1f",
      comment: "#6c664b",
      accent: "#644ac9",
      red: "#cb3a2a",
      orange: "#a34d14",
      yellow: "#846e15",
      green: "#14710a",
      cyan: "#036a96",
      blue: "#036a96",
      purple: "#644ac9",
      syntax: {
        keyword: "#a3144d",
        storage: "#a3144d",
        string: "yellow",
        function: "green",
        type: "cyan",
        property: "fg",
        number: "purple",
        bracket1: "fg",
        bracket2: "fg",
        bracket3: "fg",
      },
    },
  },
  {
    id: "nord",
    name: "Nord",
    dark: {
      bg: "#2e3440",
      raised: "#3b4252",
      sunken: "#272c36",
      selection: "#434c5e",
      fg: "#eceff4",
      muted: "#d8dee9",
      comment: "#616e88",
      accent: "#88c0d0",
      red: "#bf616a",
      orange: "#d08770",
      yellow: "#ebcb8b",
      green: "#a3be8c",
      cyan: "#8fbcbb",
      blue: "#81a1c1",
      purple: "#b48ead",
      syntax: {
        keyword: "blue",
        storage: "blue",
        string: "green",
        function: "#88c0d0",
        type: "cyan",
        variable: "#d8dee9",
        property: "#d8dee9",
        number: "purple",
        punctuation: "#eceff4",
        bracket1: "#81a1c1",
        bracket2: "#81a1c1",
        bracket3: "#81a1c1",
      },
    },
    light: {
      bg: "#eceff4",
      raised: "#e5e9f0",
      sunken: "#d8dee9",
      selection: "#d8dee9",
      fg: "#2e3440",
      muted: "#4c566a",
      comment: "#4c566a",
      accent: "#5e81ac",
      red: "#bf616a",
      orange: "#d08770",
      yellow: "#ebcb8b",
      green: "#a3be8c",
      cyan: "#8fbcbb",
      blue: "#5e81ac",
      purple: "#b48ead",
      syntax: {
        keyword: "#5e81ac",
        storage: "#5e81ac",
        string: "green",
        function: "#5e81ac",
        type: "cyan",
        property: "fg",
        number: "purple",
        bracket1: "#5e81ac",
        bracket2: "#5e81ac",
        bracket3: "#5e81ac",
      },
    },
  },
  {
    id: "gruvbox",
    name: "Gruvbox",
    dark: {
      bg: "#282828",
      raised: "#32302f",
      sunken: "#1d2021",
      selection: "#504945",
      fg: "#ebdbb2",
      muted: "#d5c4a1",
      comment: "#928374",
      accent: "#fabd2f",
      red: "#fb4934",
      orange: "#fe8019",
      yellow: "#fabd2f",
      green: "#b8bb26",
      cyan: "#8ec07c",
      blue: "#83a598",
      purple: "#d3869b",
      syntax: {
        keyword: "red",
        storage: "orange",
        string: "green",
        function: "yellow",
        type: "cyan",
        property: "blue",
        number: "purple",
        bracket1: "fg",
        bracket2: "fg",
        bracket3: "fg",
      },
    },
    light: {
      bg: "#fbf1c7",
      raised: "#f2e5bc",
      sunken: "#ebdbb2",
      selection: "#d5c4a1",
      fg: "#3c3836",
      muted: "#504945",
      comment: "#7c6f64",
      accent: "#af3a03",
      red: "#9d0006",
      orange: "#af3a03",
      yellow: "#b57614",
      green: "#79740e",
      cyan: "#427b58",
      blue: "#076678",
      purple: "#8f3f71",
      syntax: {
        keyword: "red",
        storage: "orange",
        string: "green",
        function: "yellow",
        type: "cyan",
        property: "blue",
        number: "purple",
        bracket1: "fg",
        bracket2: "fg",
        bracket3: "fg",
      },
    },
  },
  {
    id: "tokyo-night",
    name: "Tokyo Night",
    dark: {
      bg: "#1a1b26",
      raised: "#16161e",
      sunken: "#13131a",
      selection: "#283457",
      fg: "#c0caf5",
      muted: "#a9b1d6",
      comment: "#565f89",
      accent: "#7aa2f7",
      red: "#f7768e",
      orange: "#ff9e64",
      yellow: "#e0af68",
      green: "#9ece6a",
      cyan: "#7dcfff",
      blue: "#7aa2f7",
      purple: "#bb9af7",
      syntax: {
        keyword: "purple",
        storage: "purple",
        string: "green",
        function: "blue",
        type: "#2ac3de",
        property: "#73daca",
        number: "orange",
        bracket1: "#698cd6",
        bracket2: "#68b3de",
        bracket3: "#9a7ecc",
      },
    },
    light: {
      bg: "#e1e2e7",
      raised: "#d5d6db",
      sunken: "#c4c8da",
      selection: "#b7c1e3",
      fg: "#3760bf",
      muted: "#6172b0",
      comment: "#848cb5",
      accent: "#2e7de9",
      red: "#f52a65",
      orange: "#b15c00",
      yellow: "#8c6c3e",
      green: "#587539",
      cyan: "#007197",
      blue: "#2e7de9",
      purple: "#9854f1",
      syntax: {
        keyword: "purple",
        storage: "purple",
        string: "green",
        function: "blue",
        type: "#07879d",
        property: "#118c74",
        number: "orange",
        bracket1: "blue",
        bracket2: "cyan",
        bracket3: "purple",
      },
    },
  },
  {
    id: "catppuccin",
    name: "Catppuccin",
    dark: {
      bg: "#1e1e2e",
      raised: "#181825",
      sunken: "#11111b",
      selection: "#45475a",
      fg: "#cdd6f4",
      muted: "#a6adc8",
      comment: "#9399b2",
      accent: "#cba6f7",
      red: "#f38ba8",
      orange: "#fab387",
      yellow: "#f9e2af",
      green: "#a6e3a1",
      cyan: "#94e2d5",
      blue: "#89b4fa",
      purple: "#cba6f7",
      syntax: {
        keyword: "purple",
        storage: "purple",
        string: "green",
        function: "blue",
        type: "yellow",
        property: "#b4befe",
        number: "orange",
        punctuation: "#9399b2",
        bracket1: "red",
        bracket2: "orange",
        bracket3: "yellow",
      },
    },
    light: {
      bg: "#eff1f5",
      raised: "#e6e9ef",
      sunken: "#dce0e8",
      selection: "#ccd0da",
      fg: "#4c4f69",
      muted: "#6c6f85",
      comment: "#7c7f93",
      accent: "#8839ef",
      red: "#d20f39",
      orange: "#fe640b",
      yellow: "#df8e1d",
      green: "#40a02b",
      cyan: "#179299",
      blue: "#1e66f5",
      purple: "#8839ef",
      syntax: {
        keyword: "purple",
        storage: "purple",
        string: "green",
        function: "blue",
        type: "yellow",
        property: "#7287fd",
        number: "orange",
        punctuation: "#7c7f93",
        bracket1: "red",
        bracket2: "orange",
        bracket3: "yellow",
      },
    },
  },
  {
    id: "rose-pine",
    name: "Rosé Pine",
    dark: {
      bg: "#191724",
      raised: "#1f1d2e",
      sunken: "#13111d",
      selection: "#403d52",
      fg: "#e0def4",
      muted: "#908caa",
      comment: "#6e6a86",
      accent: "#ebbcba",
      red: "#eb6f92",
      orange: "#f6c177",
      yellow: "#f6c177",
      green: "#9ccfd8",
      cyan: "#9ccfd8",
      blue: "#31748f",
      purple: "#c4a7e7",
      syntax: {
        keyword: "#31748f",
        storage: "#31748f",
        string: "#f6c177",
        function: "#ebbcba",
        type: "#9ccfd8",
        property: "#c4a7e7",
        number: "#f6c177",
        punctuation: "#908caa",
        bracket1: "#908caa",
        bracket2: "#908caa",
        bracket3: "#908caa",
      },
    },
    light: {
      bg: "#faf4ed",
      raised: "#fffaf3",
      sunken: "#f2e9e1",
      selection: "#dfdad9",
      fg: "#575279",
      muted: "#797593",
      comment: "#9893a5",
      accent: "#d7827e",
      red: "#b4637a",
      orange: "#ea9d34",
      yellow: "#ea9d34",
      green: "#56949f",
      cyan: "#56949f",
      blue: "#286983",
      purple: "#907aa9",
      syntax: {
        keyword: "#286983",
        storage: "#286983",
        string: "#ea9d34",
        function: "#d7827e",
        type: "#56949f",
        property: "#907aa9",
        number: "#ea9d34",
        punctuation: "#797593",
        bracket1: "#797593",
        bracket2: "#797593",
        bracket3: "#797593",
      },
    },
  },
  {
    id: "solarized",
    name: "Solarized",
    dark: {
      bg: "#002b36",
      raised: "#073642",
      sunken: "#00212b",
      selection: "#073642",
      fg: "#93a1a1",
      muted: "#839496",
      comment: "#586e75",
      accent: "#268bd2",
      red: "#dc322f",
      orange: "#cb4b16",
      yellow: "#b58900",
      green: "#859900",
      cyan: "#2aa198",
      blue: "#268bd2",
      purple: "#6c71c4",
      syntax: {
        keyword: "green",
        storage: "green",
        string: "cyan",
        function: "blue",
        type: "yellow",
        variable: "#839496",
        property: "blue",
        number: "#d33682",
        punctuation: "#839496",
        bracket1: "#839496",
        bracket2: "#839496",
        bracket3: "#839496",
      },
    },
    light: {
      bg: "#fdf6e3",
      raised: "#eee8d5",
      sunken: "#e6dfc9",
      selection: "#eee8d5",
      fg: "#586e75",
      muted: "#657b83",
      comment: "#93a1a1",
      accent: "#268bd2",
      red: "#dc322f",
      orange: "#cb4b16",
      yellow: "#b58900",
      green: "#859900",
      cyan: "#2aa198",
      blue: "#268bd2",
      purple: "#6c71c4",
      syntax: {
        keyword: "green",
        storage: "green",
        string: "cyan",
        function: "blue",
        type: "yellow",
        variable: "#657b83",
        property: "blue",
        number: "#d33682",
        punctuation: "#657b83",
        bracket1: "#657b83",
        bracket2: "#657b83",
        bracket3: "#657b83",
      },
    },
  },
  {
    id: "one-dark",
    name: "One Dark",
    dark: {
      bg: "#282c34",
      raised: "#21252b",
      sunken: "#1e2227",
      selection: "#3e4451",
      fg: "#abb2bf",
      comment: "#5c6370",
      accent: "#61afef",
      red: "#e06c75",
      orange: "#d19a66",
      yellow: "#e5c07b",
      green: "#98c379",
      cyan: "#56b6c2",
      blue: "#61afef",
      purple: "#c678dd",
      syntax: {},
    },
    light: {
      bg: "#fafafa",
      raised: "#f0f0f0",
      sunken: "#eaeaeb",
      selection: "#e5e5e6",
      fg: "#383a42",
      comment: "#a0a1a7",
      accent: "#4078f2",
      red: "#e45649",
      orange: "#986801",
      yellow: "#c18401",
      green: "#50a14f",
      cyan: "#0184bc",
      blue: "#4078f2",
      purple: "#a626a4",
      syntax: {},
    },
  },
  {
    // Kanagawa Wave (dark) and Lotus (light), github.com/rebelot/kanagawa.nvim
    id: "kanagawa",
    name: "Kanagawa",
    dark: {
      bg: "#1f1f28",
      raised: "#2a2a37",
      sunken: "#16161d",
      selection: "#2d4f67",
      fg: "#dcd7ba",
      muted: "#c8c093",
      comment: "#727169",
      accent: "#7e9cd8",
      red: "#e46876",
      orange: "#ffa066",
      yellow: "#e6c384",
      green: "#98bb6c",
      cyan: "#7aa89f",
      blue: "#7e9cd8",
      purple: "#957fb8",
      syntax: {
        keyword: "purple",
        storage: "purple",
        string: "green",
        function: "blue",
        type: "cyan",
        variable: "fg",
        property: "yellow",
        number: "#d27e99",
        punctuation: "#9cabca",
        bracket1: "yellow",
        bracket2: "purple",
        bracket3: "blue",
      },
    },
    light: {
      bg: "#f2ecbc",
      raised: "#e5ddb0",
      sunken: "#e7dba0",
      selection: "#c9cbd1",
      fg: "#545464",
      muted: "#43436c",
      comment: "#8a8980",
      accent: "#4d699b",
      red: "#c84053",
      orange: "#cc6d00",
      yellow: "#77713f",
      green: "#6f894e",
      cyan: "#597b75",
      blue: "#4d699b",
      purple: "#624c83",
      syntax: {
        keyword: "purple",
        storage: "purple",
        string: "green",
        function: "blue",
        type: "cyan",
        variable: "fg",
        property: "yellow",
        number: "#b35b79",
        punctuation: "#4e8ca2",
        bracket1: "yellow",
        bracket2: "purple",
        bracket3: "blue",
      },
    },
  },
  {
    // Everforest medium, github.com/sainnhe/everforest
    id: "everforest",
    name: "Everforest",
    dark: {
      bg: "#2d353b",
      raised: "#343f44",
      sunken: "#232a2e",
      selection: "#475258",
      fg: "#d3c6aa",
      muted: "#9da9a0",
      comment: "#859289",
      accent: "#a7c080",
      red: "#e67e80",
      orange: "#e69875",
      yellow: "#dbbc7f",
      green: "#a7c080",
      cyan: "#83c092",
      blue: "#7fbbb3",
      purple: "#d699b6",
      syntax: {
        keyword: "red",
        storage: "orange",
        string: "cyan",
        function: "green",
        type: "yellow",
        variable: "fg",
        property: "blue",
        number: "purple",
        bracket1: "yellow",
        bracket2: "purple",
        bracket3: "blue",
      },
    },
    light: {
      bg: "#fdf6e3",
      raised: "#f4f0d9",
      sunken: "#efebd4",
      selection: "#e6e2cc",
      fg: "#5c6a72",
      muted: "#829181",
      comment: "#939f91",
      accent: "#8da101",
      red: "#f85552",
      orange: "#f57d26",
      yellow: "#dfa000",
      green: "#8da101",
      cyan: "#35a77c",
      blue: "#3a94c5",
      purple: "#df69ba",
      syntax: {
        keyword: "red",
        storage: "orange",
        string: "cyan",
        function: "green",
        type: "yellow",
        variable: "fg",
        property: "blue",
        number: "purple",
        bracket1: "yellow",
        bracket2: "purple",
        bracket3: "blue",
      },
    },
  },
  {
    // Ayu Dark and Ayu Light, github.com/ayu-theme/ayu-colors
    id: "ayu",
    name: "Ayu",
    dark: {
      bg: "#0b0e14",
      raised: "#0f131a",
      sunken: "#07090d",
      selection: "#1b3a5b",
      fg: "#bfbdb6",
      muted: "#9a9893",
      comment: "#6c7380",
      accent: "#e6b450",
      red: "#f07178",
      orange: "#ff8f40",
      yellow: "#ffb454",
      green: "#aad94c",
      cyan: "#95e6cb",
      blue: "#59c2ff",
      purple: "#d2a6ff",
      syntax: {
        keyword: "orange",
        storage: "orange",
        string: "green",
        function: "yellow",
        type: "blue",
        variable: "fg",
        property: "#39bae6",
        number: "purple",
        punctuation: "#bfbdb6",
        bracket1: "yellow",
        bracket2: "purple",
        bracket3: "blue",
      },
    },
    light: {
      bg: "#fcfcfc",
      raised: "#f3f4f5",
      sunken: "#eff0f2",
      selection: "#d3e1f5",
      fg: "#5c6166",
      muted: "#787b80",
      comment: "#a0a6ac",
      accent: "#ffaa33",
      red: "#f07171",
      orange: "#fa8d3e",
      yellow: "#f2ae49",
      green: "#86b300",
      cyan: "#4cbf99",
      blue: "#399ee6",
      purple: "#a37acc",
      syntax: {
        keyword: "orange",
        storage: "orange",
        string: "green",
        function: "yellow",
        type: "blue",
        variable: "fg",
        property: "#55b4d4",
        number: "purple",
        bracket1: "yellow",
        bracket2: "purple",
        bracket3: "blue",
      },
    },
  },
  {
    // Night Owl and Light Owl, github.com/sdras/night-owl-vscode-theme
    id: "night-owl",
    name: "Night Owl",
    dark: {
      bg: "#011627",
      raised: "#0b2942",
      sunken: "#01111d",
      selection: "#1d3b53",
      fg: "#d6deeb",
      muted: "#a2bcd1",
      comment: "#637777",
      accent: "#82aaff",
      red: "#ef5350",
      orange: "#f78c6c",
      yellow: "#ffcb8b",
      green: "#addb67",
      cyan: "#7fdbca",
      blue: "#82aaff",
      purple: "#c792ea",
      syntax: {
        keyword: "purple",
        storage: "purple",
        string: "#ecc48d",
        function: "blue",
        type: "yellow",
        variable: "fg",
        property: "cyan",
        number: "orange",
        bracket1: "yellow",
        bracket2: "purple",
        bracket3: "blue",
      },
    },
    light: {
      bg: "#fbfbfb",
      raised: "#f0f0f0",
      sunken: "#e8e8e8",
      selection: "#e0e0e0",
      fg: "#403f53",
      muted: "#5f5e70",
      comment: "#989fb1",
      accent: "#4876d6",
      red: "#de3d3b",
      orange: "#aa0982",
      yellow: "#daaa01",
      green: "#08916a",
      cyan: "#0c969b",
      blue: "#4876d6",
      purple: "#994cc3",
      syntax: {
        keyword: "purple",
        storage: "purple",
        string: "#c96765",
        function: "blue",
        type: "#111111",
        variable: "fg",
        property: "cyan",
        number: "orange",
        bracket1: "#d3423e",
        bracket2: "purple",
        bracket3: "blue",
      },
    },
  },
];

// --- Write -------------------------------------------------------------------

const write = (theme: Theme) =>
  writeFileSync(
    new URL(`../themes/${theme.id}.json`, import.meta.url),
    JSON.stringify(theme, null, 2) + "\n",
  );

for (const seed of seeds) {
  write({
    id: seed.id,
    name: seed.name,
    inspiredBy: seed.name,
    category: "brand",
    variants: { dark: variant(seed, true), light: variant(seed, false) },
  });
}
for (const seed of classics) {
  write({
    id: seed.id,
    name: seed.name,
    inspiredBy: seed.name,
    category: "classic",
    variants: { dark: fromPalette(seed.dark, true), light: fromPalette(seed.light, false) },
  });
}
console.log(`Derived ${seeds.length} brand and ${classics.length} classic themes.`);
