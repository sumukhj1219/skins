import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Site colors for places CSS can't reach: browser chrome, the web manifest,
 * the app icon and the Open Graph image. They're read from the tokens in
 * app/globals.css at build time, so the stylesheet stays the only place to
 * change them. Server-only: this reads the file system.
 */
const css = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");

function token(name: string) {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\b`));
  if (!match) throw new Error(`globals.css has no hex --${name} token`);
  return match[1].toLowerCase();
}

const background = token("background");
const foreground = token("foreground");

const LOGO_STEPS = [1, 0.62, 0.34, 0.14];

export const siteColors = {
  background,
  foreground,
  muted: token("muted"),
  // The logo's four bars, mixed the same way as --logo-1 … --logo-4.
  logo: LOGO_STEPS.map((amount) => mixOklab(foreground, background, amount)),
};

// `color-mix(in oklab, a <amount>, b)` for two hex colors.
function mixOklab(a: string, b: string, amount: number) {
  const [l1, a1, b1] = toOklab(a);
  const [l2, a2, b2] = toOklab(b);
  const mix = (x: number, y: number) => x * amount + y * (1 - amount);
  return fromOklab([mix(l1, l2), mix(a1, a2), mix(b1, b2)]);
}

// Function declarations (not const arrows) so they're hoisted: siteColors
// above calls them while the module is still initializing.
function toLinear(c: number) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function toGamma(c: number) {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
}

function toOklab(hex: string): [number, number, number] {
  const [r, g, b] = [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function fromOklab([L, A, B]: [number, number, number]) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return `#${rgb
    .map((c) =>
      Math.round(Math.min(1, Math.max(0, toGamma(c))) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}
