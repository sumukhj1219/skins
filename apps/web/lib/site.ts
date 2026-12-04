/**
 * The site's public origin, for absolute links (llms.txt). Set
 * NEXT_PUBLIC_SITE_URL once there's a domain; on Vercel it falls back to the
 * production URL Vercel provides at build time.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const themeFilePath = (theme: string, target: string, mode: string) =>
  `/t/${theme}/${target}/${mode}`;

export const repoUrl = "https://github.com/sumukhj1219/skins";

/** The X (Twitter) profile. Guessed from the GitHub username: confirm it. */
export const xUrl = "https://x.com/sumukhj1219";
