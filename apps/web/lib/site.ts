/** Where the source lives. Update if the repository moves. */
export const repoUrl = "https://github.com/sumukhj1219/skins";

/** The X (Twitter) profile. Guessed from the GitHub username: confirm it. */
export const xUrl = "https://x.com/sumukhj1219";

/** localStorage key for the site's light/dark choice. */
export const siteThemeKey = "skins-site-theme";

/**
 * Runs in <head> before first paint: applies a saved dark choice so the page
 * doesn't flash light first. Light is the default.
 */
export const siteThemeScript = `(function(){try{if(localStorage.getItem("${siteThemeKey}")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`;
