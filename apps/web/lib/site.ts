import type { TargetId } from "@skins/themes/adapters";

/**
 * The site's public origin, used for canonical URLs, Open Graph tags, the
 * sitemap and llms.txt. NEXT_PUBLIC_SITE_URL overrides it (e.g. for previews).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://skins.sumukh.art").replace(
  /\/$/,
  "",
);

export const siteName = "Skins";

export const siteTitle = "Skins: Themes for T3 Code and Ghostty";

export const siteDescription =
  "Themes for T3 Code and Ghostty, with gradient backgrounds, inspired by the dev tools you build with and the classic editor themes you love. Preview them live, then copy or download.";

export const siteKeywords = [
  "T3 Code theme",
  "Ghostty theme",
  "Ghostty gradient background",
  "terminal theme",
  "terminal color scheme",
  "dark theme",
  "light theme",
  "Dracula",
  "Catppuccin",
  "Tokyo Night",
  "Nord",
  "Gruvbox",
];

/**
 * The tools the site and CLI offer. @skins/themes still has adapters for
 * Claude Code and Codex CLI, and /t/ still serves their files for older CLI
 * versions, but they aren't shown or installed.
 */
export const siteTools = ["t3-code", "ghostty"] as const satisfies readonly TargetId[];

export const themeFilePath = (theme: string, target: string, mode: string) =>
  `/t/${theme}/${target}/${mode}`;

/** The npm package for the `skins` CLI (the name `skins` is taken on npm). */
const cliPackage = "skins-cli";

/** The command that installs a theme for one tool: --t3-code or --ghostty. */
export const cliCommand = (theme: string, tool: string, mode: string, gradient = false) =>
  [
    `npx ${cliPackage} add ${theme} --${tool}`,
    mode === "light" && "--mode light",
    gradient && "--gradient",
  ]
    .filter(Boolean)
    .join(" ");

export const repoUrl = "https://github.com/sumukhj1219/skins";

export const xHandle = "@biggbloo";
export const xUrl = "https://x.com/biggbloo";
