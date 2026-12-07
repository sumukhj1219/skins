import { themes, type Theme } from "@skins/themes";
import { adapters, gradientTargets } from "@skins/themes/adapters";
import { repoUrl, siteTools, siteUrl, themeFilePath } from "@/lib/site";

const tools: { id: (typeof siteTools)[number]; name: string; note?: string; extra?: string[] }[] = [
  {
    id: "claude-code",
    name: "Claude Code",
    note: "Claude Code watches ~/.claude/themes/; if that folder didn't exist when it started, restart it once. Claude Code draws on the terminal's background, so pair it with the Ghostty theme of the same name.",
  },
  {
    id: "codex-cli",
    name: "Codex CLI",
    note: "The theme colors code blocks and diffs; the rest of Codex uses the terminal's colors, so pair it with the Ghostty theme.",
  },
  { id: "ghostty", name: "Ghostty" },
  {
    id: "t3-code",
    name: "T3 Code",
    note: "Or, on a T3 Code server, save the file in ~/.t3/userdata/themes/ and run `t3 theme set <file name without .json>`.",
  },
];

const example = themes.find((t) => t.id === "dracula") ?? themes[0];

function installSection(tool: (typeof tools)[number]) {
  const file = adapters[tool.id](example, "dark");
  const url = siteUrl + themeFilePath(example.id, tool.id, "dark");
  const lines = [`### ${tool.name}`, ""];
  if (file.install.path) {
    const dir = file.install.path.slice(0, file.install.path.lastIndexOf("/"));
    lines.push(
      "```sh",
      `mkdir -p ${dir} && curl -fsSL ${url} -o ${file.install.path}`,
      "```",
      "",
      `Then ${file.install.then}.`,
    );
  } else {
    lines.push(`Download ${url}, then ${file.install.then}.`);
  }
  if (tool.note) lines.push("", tool.note);
  return lines.join("\n");
}

function themeLine(theme: Theme) {
  const accent = theme.variants.dark.accent.base;
  return `- \`${theme.id}\`: ${theme.name} (dark accent ${accent}). Example: [Ghostty, dark](${siteUrl}${themeFilePath(theme.id, "ghostty", "dark")})`;
}

export function llmsTxt() {
  const brands = themes.filter((t) => t.category === "brand");
  const classics = themes.filter((t) => t.category === "classic");
  const toolIds = siteTools.join(", ");

  return `# Skins

> Themes for Claude Code, Codex CLI, T3 Code and Ghostty, with optional gradient backgrounds for T3 Code and Ghostty, inspired by developer brands and classic editor themes. Every theme has a dark and a light variant and passes WCAG AA contrast. Themes are unofficial and not affiliated with the brands that inspired them.

Preview themes at ${siteUrl}/?theme=<theme>&mode=<dark|light>&app=<tool>.

## Theme files

Every theme is available for every tool as a plain file, ready to save:

\`${siteUrl}/t/<theme>/<tool>/<mode>\`

- \`<theme>\`: a theme id from the lists below
- \`<tool>\`: one of ${toolIds}
- \`<mode>\`: dark or light

Each file is named \`skins-<theme>-<mode>\` with the tool's extension. The examples below install \`${example.id}\` in dark mode; swap in any theme and mode.

Gradient variants exist for ${gradientTargets.join(" and ")}: \`${siteUrl}/t/<theme>/<tool>/<mode>/gradient\`, named \`skins-<theme>-<mode>-gradient\`. Ghostty's (1.2 or later) also needs its background image saved in the same folder: the same URL plus \`.png\`.

Or let the CLI do it: \`npx skins-cli add <theme>\` finds the installed tools and installs for each (\`--gradient\`, \`--mode light\`, \`--ghostty\` and so on).

## Install

${tools.map(installSection).join("\n\n")}

## Brand themes

${brands.map(themeLine).join("\n")}

## Classic themes

${classics.map(themeLine).join("\n")}

## Optional

- [Source code](${repoUrl}): themes are JSON files in packages/themes/themes; converters in packages/themes/src/adapters
`;
}
