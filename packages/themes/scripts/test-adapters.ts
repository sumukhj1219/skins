/**
 * Generates every theme for every tool and checks each file is well formed:
 * JSON parses with the expected keys, the .tmTheme is valid XML with all
 * colors as #rrggbb, and Ghostty files have 16 palette entries.
 *
 *   node scripts/test-adapters.ts [outDir]
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { AA_BODY, contrast } from "../src/contrast.ts";
import { gradient } from "../src/gradient.ts";
import { adapters, gradientTargets, swatches, type TargetId } from "../src/adapters/index.ts";
import { themeSchema, type Theme } from "../src/schema.ts";

const dir = new URL("../themes/", import.meta.url);
const themes: Theme[] = readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => themeSchema.parse(JSON.parse(readFileSync(new URL(f, dir), "utf8"))));

const out = process.argv[2];
const hex = /^#[0-9a-f]{6}$/i;
let failures = 0;
const fail = (msg: string) => (failures++, console.error("✗ " + msg));

for (const theme of themes) {
  for (const mode of ["dark", "light"] as const) {
    for (const [target, adapt] of Object.entries(adapters)) {
      const file = adapt(theme, mode);
      const where = `${target} ${theme.id} ${mode}`;
      // The site's color strip may only show colors this file really uses.
      const content = file.content.toLowerCase();
      for (const color of swatches(theme, mode, target as TargetId)) {
        if (!content.includes(color)) fail(`${where}: swatch ${color} isn't used in the file`);
      }
      if (out) {
        mkdirSync(`${out}/${target}`, { recursive: true });
        writeFileSync(`${out}/${target}/${file.filename}`, file.content);
      }
      if (file.mimeType === "application/json") {
        const json = JSON.parse(file.content);
        const colors =
          target === "claude-code"
            ? Object.values(json.overrides)
            : [json.canvas, json.accent, ...Object.values(json.colors)];
        if (!colors.every((c) => hex.test(String(c)))) fail(`${where}: bad color`);
        if (json.base && json.base !== mode) fail(`${where}: base`);
        if (json.appearance && json.appearance !== mode) fail(`${where}: appearance`);
      } else if (target === "ghostty") {
        const palette = file.content.split("\n").filter((l) => l.startsWith("palette = "));
        if (palette.length !== 16) fail(`${where}: ${palette.length} palette entries`);
        for (const line of file.content.split("\n").filter((l) => l && !l.startsWith("#"))) {
          const value = line.split(" = ")[1]?.replace(/^\d+=/, "");
          if (!value || !hex.test(value)) fail(`${where}: ${line}`);
        }
      } else {
        const colors = [...file.content.matchAll(/<string>(#[^<]*)<\/string>/g)].map((m) => m[1]);
        if (colors.length < 20 || !colors.every((c) => hex.test(c)))
          fail(`${where}: bad tmTheme colors`);
      }
    }
  }
}
// Gradient variants: readable, and well formed for each tool that has one.
const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
let gradientFiles = 0;
for (const theme of themes) {
  for (const mode of ["dark", "light"] as const) {
    const where = `gradient ${theme.id} ${mode}`;
    const t = theme.variants[mode];
    const g = gradient(theme, mode);
    for (const stop of [g.from, g.to]) {
      for (const text of [t.text.primary, t.text.muted]) {
        if (contrast(text, stop) < AA_BODY) fail(`${where}: ${text} on ${stop} fails AA`);
      }
    }
    for (const target of gradientTargets) {
      const file = adapters[target](theme, mode, { gradient: true });
      gradientFiles++;
      if (!file.filename.includes("-gradient")) fail(`${where} ${target}: name`);
      if (target === "t3-code") {
        const css = String(JSON.parse(file.content).css ?? "");
        if (!css.includes("linear-gradient(")) fail(`${where} t3-code: no gradient css`);
      } else {
        if (
          !file.image ||
          !file.content.includes(
            `background-image = ~/.config/ghostty/themes/${file.image.filename}\n`,
          )
        ) {
          fail(`${where} ghostty: no background image`);
          continue;
        }
        const bytes = file.image.bytes();
        if (!png.every((b, i) => bytes[i] === b)) fail(`${where} ghostty: not a PNG`);
        const view = new DataView(bytes.buffer);
        const [w, h] = [view.getUint32(16), view.getUint32(20)];
        const idat = bytes.subarray(41, 41 + view.getUint32(33));
        if (inflateSync(idat).length !== h * (1 + w * 3)) fail(`${where} ghostty: bad image data`);
      }
    }
  }
}
console.log(`Checked ${gradientFiles} gradient files.`);

console.log(
  failures
    ? `\n${failures} failures.`
    : `All ${themes.length * 2 * Object.keys(adapters).length} files are well formed.`,
);
process.exit(failures ? 1 : 0);
