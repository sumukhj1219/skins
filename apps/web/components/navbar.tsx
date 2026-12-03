import { GithubLogoIcon, XLogoIcon } from "@phosphor-icons/react/ssr";
import { SiteThemeToggle } from "@/components/site-theme-toggle";
import { navButton } from "@/components/ui/nav-button";
import { getStarCount } from "@/lib/github";
import { repoUrl, xUrl } from "@/lib/site";

const compact = new Intl.NumberFormat("en", { notation: "compact" });

/** Top bar, aligned right: GitHub with its star count, X, and the site theme switch. */
export async function Navbar() {
  const stars = await getStarCount();
  return (
    <header className="h-16 shrink-0">
      <nav className="mx-auto flex h-full max-w-7xl items-center justify-end gap-2 px-6">
        <a
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={stars === null ? "Skins on GitHub" : `Skins on GitHub, ${stars} stars`}
          title="GitHub"
          className={navButton({ square: stars === null })}
        >
          <GithubLogoIcon size={18} />
          {stars !== null && <span className="tabular-nums">{compact.format(stars)}</span>}
        </a>
        <a
          href={xUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Skins on X"
          title="X"
          className={navButton({ square: true })}
        >
          <XLogoIcon size={18} />
        </a>
        <SiteThemeToggle />
      </nav>
    </header>
  );
}
