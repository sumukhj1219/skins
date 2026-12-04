import type { ThemeTokens } from "../schema.ts";
import { names, tokens, type Adapter } from "./types.ts";

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const scopes: [name: string, scope: string, color: (t: ThemeTokens) => string][] = [
  ["Comment", "comment, punctuation.definition.comment", (t) => t.syntax.comment],
  ["String", "string, markup.inline.raw", (t) => t.syntax.string],
  ["Number", "constant.numeric, constant.language, constant.character", (t) => t.syntax.number],
  ["Keyword", "keyword, keyword.control, keyword.operator.new", (t) => t.syntax.keyword],
  ["Storage", "storage, storage.type, storage.modifier", (t) => t.syntax.storage],
  [
    "Function",
    "entity.name.function, support.function, meta.function-call",
    (t) => t.syntax.function,
  ],
  [
    "Type",
    "entity.name.type, entity.name.class, support.type, support.class, entity.other.inherited-class",
    (t) => t.syntax.type,
  ],
  ["Variable", "variable, variable.parameter", (t) => t.syntax.variable],
  [
    "Property",
    "variable.other.property, variable.other.object.property, meta.object-literal.key, support.variable.property",
    (t) => t.syntax.property,
  ],
  ["Punctuation", "punctuation, keyword.operator", (t) => t.syntax.punctuation],
  ["Tag", "entity.name.tag", (t) => t.syntax.keyword],
  ["Attribute", "entity.other.attribute-name", (t) => t.syntax.property],
  ["Heading", "markup.heading", (t) => t.syntax.function],
];

/**
 * Codex CLI syntax theme: a TextMate .tmTheme (XML plist) in
 * ~/.codex/themes/, picked with /theme. It colors code blocks and diffs; the
 * rest of Codex's interface uses the terminal's colors.
 */
export const codexCli: Adapter = (theme, mode) => {
  const t = tokens(theme, mode);
  const { slug, title } = names(theme, mode);

  const dict = (entries: Record<string, string>) =>
    `<dict>${Object.entries(entries)
      .map(([k, v]) => `<key>${k}</key><string>${xml(v)}</string>`)
      .join("")}</dict>`;
  const rule = (name: string, scope: string, settings: Record<string, string>) =>
    `    <dict><key>name</key><string>${name}</string><key>scope</key><string>${scope}</string><key>settings</key>${dict(settings)}</dict>`;

  const rules = [
    `    <dict><key>settings</key>${dict({
      background: t.surface.base,
      foreground: t.text.primary,
      caret: t.text.primary,
      selection: t.surface.selection,
      lineHighlight: t.surface.hover,
      invisibles: t.text.subtle,
    })}</dict>`,
    ...scopes.map(([name, scope, color]) => rule(name, scope, { foreground: color(t) })),
    rule("Inserted", "markup.inserted", {
      foreground: t.diff.addedText,
      background: t.diff.addedBg,
    }),
    rule("Deleted", "markup.deleted", {
      foreground: t.diff.removedText,
      background: t.diff.removedBg,
    }),
    rule("Changed", "markup.changed", { foreground: t.status.warning }),
  ];

  const content = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>name</key><string>${xml(title)}</string>
  <key>comment</key><string>${xml(`Unofficial, inspired by ${theme.inspiredBy}. Made with Skins.`)}</string>
  <key>settings</key>
  <array>
${rules.join("\n")}
  </array>
</dict>
</plist>
`;

  return {
    filename: `${slug}.tmTheme`,
    mimeType: "application/xml",
    content,
    install: {
      path: `~/.codex/themes/${slug}.tmTheme`,
      then: `run /theme in Codex and pick ${slug}`,
    },
  };
};
