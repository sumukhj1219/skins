/**
 * The site's public origin, used for canonical URLs, Open Graph tags, the
 * sitemap and llms.txt. NEXT_PUBLIC_SITE_URL overrides it (e.g. for previews).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://skins.sumukh.art").replace(
  /\/$/,
  "",
);

export const siteName = "Skins";

export const siteTitle = "Skins: Themes for Claude Code, Codex CLI, T3 Code and Ghostty";

export const siteDescription =
  "Themes for Claude Code, Codex CLI, T3 Code and Ghostty, inspired by the dev tools you build with and the classic editor themes you love. Preview them live, then copy or download.";

export const siteKeywords = [
  "Claude Code theme",
  "Codex CLI theme",
  "T3 Code theme",
  "Ghostty theme",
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

export const themeFilePath = (theme: string, target: string, mode: string) =>
  `/t/${theme}/${target}/${mode}`;

/** The npm package for the `skins` CLI (the name `skins` is taken on npm). */
const cliPackage = "skins-cli";

/**
 * One command that installs a theme: for every supported tool found, or with
 * `tool`, only for that one (the CLI's --<tool> flag).
 */
export const cliCommand = (theme: string, mode: string, tool?: string) =>
  [`npx ${cliPackage} add ${theme}`, tool && `--${tool}`, mode === "light" && "--mode light"]
    .filter(Boolean)
    .join(" ");

export const repoUrl = "https://github.com/sumukhj1219/skins";

export const xHandle = "@biggbloo";
export const xUrl = "https://x.com/biggbloo";
