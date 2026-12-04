/**
 * The site's public origin, used for canonical URLs, Open Graph tags, the
 * sitemap and llms.txt. NEXT_PUBLIC_SITE_URL overrides it (e.g. for previews).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://skins.sumukh.art").replace(
  /\/$/,
  "",
);

export const siteName = "Skins";

export const siteTitle = "Skins: themes for Claude Code, Codex CLI, T3 Code and Ghostty";

export const siteDescription =
  "Color themes for Claude Code, Codex CLI, T3 Code and Ghostty, inspired by the dev tools you build with and the classic editor themes you love. Preview them live, then copy or download.";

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

export const repoUrl = "https://github.com/sumukhj1219/skins";

/** The creator's X (Twitter) profile. */
export const xHandle = "@biggbloo";
export const xUrl = "https://x.com/biggbloo";
