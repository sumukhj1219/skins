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

/** Encodes 8-bit pixels as a PNG: RGB (3 channels) or RGBA (4). */
function png(
  width: number,
  height: number,
  channels: 3 | 4,
  pixel: (x: number, y: number) => number[],
) {
  const stride = 1 + width * channels;
  const raw = new Uint8Array(height * stride);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) raw.set(pixel(x, y), y * stride + 1 + x * channels);
  }
  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  header.set([8, channels === 3 ? 2 : 6, 0, 0, 0], 8); // 8-bit, no interlace
  const parts = [
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header),
    chunk("IDAT", zlibStored(raw)),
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
  return png(32, 32, 4, () => {
    const v = next();
    return [
      v < 0.5 ? 0 : 255,
      v < 0.5 ? 0 : 255,
      v < 0.5 ? 0 : 255,
      Math.round(Math.abs(v - 0.5) * 12),
    ];
  });
}

/**
 * The gradient as a small RGB PNG, for Ghostty's background-image (stretched
 * to the window, which keeps it smooth). Pure JavaScript, so it runs in the
 * browser and on the server alike.
 */
export function gradientPng(g: Gradient, width = 160, height = 100): Uint8Array<ArrayBuffer> {
  const rad = (g.angle * Math.PI) / 180;
  // CSS angles: 0deg points up, 90deg right.
  const [dx, dy] = [Math.sin(rad), -Math.cos(rad)];
  const half = (Math.abs(dx) * width + Math.abs(dy) * height) / 2;
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [from, to] = [rgb(g.from), rgb(g.to)];
  return png(width, height, 3, (x, y) => {
    const p = ((x + 0.5 - width / 2) * dx + (y + 0.5 - height / 2) * dy) / (2 * half) + 0.5;
    const k = Math.min(1, Math.max(0, p / g.at));
    return from.map((c, i) => Math.round(c + (to[i] - c) * k));
  });
}
