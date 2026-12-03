/**
 * Validates every theme file against the schema and checks WCAG AA contrast
 * for body text. Run with `pnpm --filter @skins/themes check`.
 */
import { readdirSync, readFileSync } from "node:fs";
import { AA_BODY, contrast } from "./contrast.ts";
import { themeSchema, type ThemeTokens } from "./schema.ts";

const dir = new URL("../themes/", import.meta.url);

/** Text that must stay readable, paired with the surfaces it sits on. */
function bodyTextPairs(t: ThemeTokens): [string, string, string][] {
  const pairs: [string, string, string][] = [];
  for (const surface of ["base", "raised", "sunken"] as const) {
    for (const text of ["primary", "muted"] as const) {
      pairs.push([`text.${text} on surface.${surface}`, t.text[text], t.surface[surface]]);
    }
    for (const [name, value] of Object.entries(t.syntax)) {
      pairs.push([`syntax.${name} on surface.${surface}`, value, t.surface[surface]]);
    }
  }
  pairs.push(["accent.onAccent on accent.base", t.accent.onAccent, t.accent.base]);
  pairs.push(["diff.addedText on diff.addedBg", t.diff.addedText, t.diff.addedBg]);
  pairs.push(["diff.removedText on diff.removedBg", t.diff.removedText, t.diff.removedBg]);
  return pairs;
}

let failures = 0;
const files = readdirSync(dir).filter((f) => f.endsWith(".json"));

for (const file of files) {
  const before = failures;
  const parsed = themeSchema.safeParse(JSON.parse(readFileSync(new URL(file, dir), "utf8")));
  if (!parsed.success) {
    failures++;
    console.error(`✗ ${file}: invalid theme\n${parsed.error.message}`);
    continue;
  }
  const theme = parsed.data;
  if (`${theme.id}.json` !== file) {
    failures++;
    console.error(`✗ ${file}: id "${theme.id}" must match the file name`);
  }
  for (const [mode, tokens] of Object.entries(theme.variants)) {
    for (const [label, fg, bg] of bodyTextPairs(tokens)) {
      const ratio = contrast(fg, bg);
      if (ratio < AA_BODY) {
        failures++;
        console.error(`✗ ${file} ${mode}: ${label} is ${ratio.toFixed(2)}:1, needs ${AA_BODY}:1`);
      }
    }
  }
  if (failures === before) console.log(`✓ ${file}`);
}

if (failures) {
  console.error(`\n${failures} problem(s) found.`);
  process.exit(1);
}
console.log(`\nAll ${files.length} themes pass.`);
