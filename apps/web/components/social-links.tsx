import { GithubLogoIcon, XLogoIcon } from "@phosphor-icons/react/ssr";
import { navButton } from "@/components/ui/badge";
import { repoUrl, xUrl } from "@/lib/site";

const compact = new Intl.NumberFormat("en", { notation: "compact" });

/** GitHub and X buttons. Pass `stars` to show the repository's star count. */
export function SocialLinks({ stars = null }: { stars?: number | null }) {
  return (
    <>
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
    </>
  );
}
