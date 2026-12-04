import Link from "next/link";
import { column, CornerRow } from "@/components/frame";
import { SocialLinks } from "@/components/social-links";
import { SoundToggle } from "@/components/ui/sound-toggle";
import { Wordmark } from "@/components/wordmark";
import { getStarCount } from "@/lib/github";

export async function Navbar() {
  const stars = await getStarCount();
  return (
    <header className="relative z-20 shrink-0 border-b border-line">
      <nav className={`${column} flex h-16 items-center gap-2 px-6`}>
        <Link href="/" className="mr-auto text-base font-semibold tracking-tight">
          <Wordmark compact />
        </Link>
        <SoundToggle />
        <SocialLinks stars={stars} />
      </nav>
      <CornerRow />
    </header>
  );
}
