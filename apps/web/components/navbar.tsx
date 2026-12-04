import { GithubLogoIcon, XLogoIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { column, CornerRow } from "@/components/frame";
import { Logo } from "@/components/logo";
import { navButton } from "@/components/ui/badge";
import { getStarCount } from "@/lib/github";
import { repoUrl, xUrl } from "@/lib/site";

const compact = new Intl.NumberFormat("en", { notation: "compact" });

export async function Navbar() {
  const stars = await getStarCount();
  return (
    <header className="relative z-20 shrink-0 border-b border-line">
      <nav className={`${column} flex h-16 items-center gap-2 px-6`}>
        <Link href="/" className="mr-auto flex items-center gap-2 text-base font-semibold tracking-tight">
          <Logo className="h-[1.1rem]" />
          Skins
        </Link>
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
      </nav>
      {/* Squares where the navbar line meets the page rails. */}
      <CornerRow />
    </header>
  );
}
