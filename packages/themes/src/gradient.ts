import { mix } from "./color.ts";
import { AA_BODY, contrast } from "./contrast.ts";
import type { Theme, ThemeMode } from "./schema.ts";

/**
 * A theme's optional gradient background: a glow of the accent in the top
 * left corner, the editor background through the middle, and a hint of the
 * keyword color in the bottom right. One definition drives T3 Code's CSS,
 * Ghostty's background image and the site's preview.
 */
export type Gradient = { angle: number; stops: [string, string, string] };

/**
 * The tint starts strong and backs off until the muted text still passes WCAG
 * AA on every stop, so a gradient never costs readability.
 */
export function gradient(theme: Theme, mode: ThemeMode): Gradient {
  const t = theme.variants[mode];
  const dark = mode === "dark";
  const base = t.surface.base;
  for (let strength = 1; ; strength -= 0.1) {
    const stops: Gradient["stops"] = [
      mix(base, t.accent.base, (dark ? 0.3 : 0.2) * strength),
      base,
      mix(base, t.syntax.keyword, (dark ? 0.18 : 0.12) * strength),
    ];
    const readable = stops.every(
      (stop) =>
        contrast(t.text.muted, stop) >= AA_BODY && contrast(t.text.primary, stop) >= AA_BODY,
    );
    if (readable || strength <= 0.1) return { angle: 135, stops };
  }
}

/** The gradient as a CSS background value. */
export const gradientCss = ({ angle, stops }: Gradient) =>
  `linear-gradient(${angle}deg, ${stops[0]} 0%, ${stops[1]} 55%, ${stops[2]} 100%)`;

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
  const [c0, c1, c2] = g.stops.map(rgb);

  const raw = new Uint8Array(height * (1 + width * 3));
  for (let y = 0; y < height; y++) {
    const row = y * (1 + width * 3);
    for (let x = 0; x < width; x++) {
      const p = ((x + 0.5 - width / 2) * dx + (y + 0.5 - height / 2) * dy) / (2 * half) + 0.5;
      const [from, to, t] = p < 0.55 ? [c0, c1, p / 0.55] : [c1, c2, (p - 0.55) / 0.45];
      const k = Math.min(1, Math.max(0, t));
      for (let i = 0; i < 3; i++)
        raw[row + 1 + x * 3 + i] = Math.round(from[i] + (to[i] - from[i]) * k);
    }
  }

  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  header.set([8, 2, 0, 0, 0], 8); // 8-bit RGB, no interlace
  const parts = [
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header),
    chunk("IDAT", zlibStored(raw)),
    chunk("IEND", new Uint8Array()),
  ];
  const png = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    png.set(p, at);
    at += p.length;
  }
  return png;
}
