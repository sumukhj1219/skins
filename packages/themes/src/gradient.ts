import { mix } from "./color.ts";
import { AA_BODY, contrast } from "./contrast.ts";
import type { Theme, ThemeMode } from "./schema.ts";

/**
 * A theme's optional gradient background: a soft glow of the accent from the
 * top left corner, fading into the editor background by `at` (0 to 1) of the
 * way across. One definition drives T3 Code's CSS, Ghostty's background image
 * and the site's preview.
 */
export type Gradient = { angle: number; from: string; to: string; at: number };

/**
 * The glow starts strong and backs off until body and muted text still pass
 * WCAG AA on it, so a gradient never costs readability.
 */
export function gradient(theme: Theme, mode: ThemeMode): Gradient {
  const t = theme.variants[mode];
  const base = t.surface.base;
  for (let strength = 1; ; strength -= 0.1) {
    const from = mix(base, t.accent.base, (mode === "dark" ? 0.32 : 0.22) * strength);
    const readable =
      contrast(t.text.muted, from) >= AA_BODY && contrast(t.text.primary, from) >= AA_BODY;
    if (readable || strength <= 0.1) return { angle: 135, from, to: base, at: 0.7 };
  }
}

/** The gradient as a CSS image, blended in OKLab so it fades evenly. */
export const gradientCss = ({ angle, from, to, at }: Gradient) =>
  `linear-gradient(${angle}deg in oklab, ${from} 0%, ${to} ${Math.round(at * 100)}%)`;

/**
 * A faint, tiling grain over the gradient. Screens show colors in 256 steps,
 * so a slow fade between close colors shows bands; the grain breaks them up
 * (dithering) without being visible itself. A data: URI, as T3 Code themes
 * can't load files.
 */
const grainUrl = () => `url("data:image/png;base64,${btoa(String.fromCharCode(...grainPng()))}")`;

/** Grain over gradient: a CSS background-image value. */
export const gradientBackground = (g: Gradient) => `${grainUrl()}, ${gradientCss(g)}`;

// --- PNG ---------------------------------------------------------------------

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(bytes: Uint8Array) {
  let c = 0xffffffff;
  for (const b of bytes) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Uint8Array) {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  out.set(
    [...type].map((ch) => ch.charCodeAt(0)),
    4,
  );
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}

function deflate(raw: Uint8Array): Uint8Array {
  const z = zlib();
  return z ? new Uint8Array(z.deflateSync(raw, { level: 9 })) : zlibStored(raw);
}

/** zlib data with uncompressed (stored) deflate blocks: no zlib needed. */
function zlibStored(raw: Uint8Array) {
  const blocks = Math.ceil(raw.length / 65535);
  const out = new Uint8Array(2 + raw.length + blocks * 5 + 4);
  out.set([0x78, 0x01]);
  let at = 2;
  for (let i = 0; i < blocks; i++) {
    const part = raw.subarray(i * 65535, (i + 1) * 65535);
    out[at] = i === blocks - 1 ? 1 : 0;
    out[at + 1] = part.length & 0xff;
    out[at + 2] = part.length >> 8;
    out[at + 3] = ~part.length & 0xff;
    out[at + 4] = (~part.length >> 8) & 0xff;
    out.set(part, at + 5);
    at += 5 + part.length;
  }
  let a = 1;
  let b = 0;
  for (const byte of raw) {
    a = (a + byte) % 65521;
    b = (b + a) % 65521;
  }
  new DataView(out.buffer).setUint32(at, ((b << 16) | a) >>> 0);
  return out;
}

/**
 * Node's zlib, found without an import so this file still bundles for the
 * browser, where it's undefined and PNGs use stored blocks instead.
 */
function zlib() {
  const node = (globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }).process;
  return node?.getBuiltinModule?.("node:zlib") as typeof import("node:zlib") | undefined;
}

/**
 * Encodes 8-bit pixels as a PNG: RGB (3 channels) or RGBA (4). Rows use the
 * Sub filter (each byte minus the one a pixel to its left), which makes
 * smooth gradients compress well; with Node's zlib the data is deflated.
 */
function png(
  width: number,
  height: number,
  channels: 3 | 4,
  /** Writes row y's pixels, `channels` bytes each, into `row`. */
  fillRow: (y: number, row: Uint8Array) => void,
) {
  const stride = 1 + width * channels;
  const raw = new Uint8Array(height * stride);
  const row = new Uint8Array(width * channels);
  for (let y = 0; y < height; y++) {
    fillRow(y, row);
    const at = y * stride;
    raw[at] = 1; // Sub
    for (let i = 0; i < row.length; i++) {
      raw[at + 1 + i] = (row[i] - (i >= channels ? row[i - channels] : 0)) & 0xff;
    }
  }
  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  header.set([8, channels === 3 ? 2 : 6, 0, 0, 0], 8); // 8-bit, no interlace
  const parts = [
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header),
    chunk("IDAT", deflate(raw)),
    chunk("IEND", new Uint8Array()),
  ];
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

/** A seeded random number generator (mulberry32), so the grain never changes. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A 32×32 tile of white and black specks, each at most ~2% opaque. */
function grainPng() {
  const next = random(7);
  return png(32, 32, 4, (_, row) => {
    for (let x = 0; x < 32; x++) {
      const v = next();
      row.fill(v < 0.5 ? 0 : 255, x * 4, x * 4 + 3);
      row[x * 4 + 3] = Math.round(Math.abs(v - 0.5) * 12);
    }
  });
}

/** An 8×8 Bayer matrix: thresholds for ordered dithering, 0 to 63. */
const bayer = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

/**
 * The gradient as an RGB PNG, for Ghostty's background-image. A slow fade
 * between close colors has few 8-bit steps, so stretched it shows bands;
 * it's drawn near screen size and dithered (each pixel nudged under half a
 * step, in a fixed pattern), which the eye blends into a smooth fade. Deflated
 * it's about 90 KB. Server only: it needs Node's zlib.
 */
export function gradientPng(g: Gradient, width = 2560, height = 1600): Uint8Array<ArrayBuffer> {
  if (!zlib()) throw new Error("gradientPng needs Node's zlib");
  const rad = (g.angle * Math.PI) / 180;
  // CSS angles: 0deg points up, 90deg right.
  const [dx, dy] = [Math.sin(rad), -Math.cos(rad)];
  const half = (Math.abs(dx) * width + Math.abs(dy) * height) / 2;
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [from, to] = [rgb(g.from), rgb(g.to)];
  return png(width, height, 3, (y, row) => {
    const dither = bayer[y & 7];
    for (let x = 0; x < width; x++) {
      const p = ((x + 0.5 - width / 2) * dx + (y + 0.5 - height / 2) * dy) / (2 * half) + 0.5;
      const k = Math.min(1, Math.max(0, p / g.at));
      const nudge = (dither[x & 7] + 0.5) / 64 - 0.5;
      for (let i = 0; i < 3; i++) {
        row[x * 3 + i] = Math.min(
          255,
          Math.max(0, Math.round(from[i] + (to[i] - from[i]) * k + nudge)),
        );
      }
    }
  });
}
