import { themes } from "@skins/themes";
import { Suspense } from "react";
import { BrandBadges } from "@/components/brand-badges";
import { Navbar } from "@/components/navbar";
import { PreviewSection } from "@/components/preview";
import { ThemeBadges } from "@/components/theme-badges";
import { classics } from "@/lib/classics";

const themeIds = themes.map((t) => t.id);

/*
 * Vertical rhythm (8px grid):
 *   navbar           64px  (h-16)
 *   → hero          128px  (pt-32), 96px on small screens
 *   title → copy     24px  (gap-6)
 *   hero → badges    64px  (mt-16)
 *   badges → preview 128px (mt-32)
 *   tabs → window    32px  (gap-8, inside TargetTabs)
 *   page bottom     128px  (pb-32)
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col items-center px-6 pt-24 pb-32 sm:pt-32">
        <section className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-6xl leading-none tracking-tighter sm:text-7xl">
            Skins
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-balance text-foreground/70 sm:text-lg">
            Themes for Claude Code, Codex CLI and T3 Code, inspired by the
            tools you build with and the classics you love.
          </p>
        </section>
        <section aria-label="Themes" className="mt-16">
          {/* The badges pick the theme. Until the URL is read, show them unselected. */}
          <Suspense fallback={<BrandBadges themeIds={themeIds} classics={classics} />}>
            <ThemeBadges themeIds={themeIds} classics={classics} />
          </Suspense>
        </section>
        <div className="mt-32 flex w-full justify-center">
          <PreviewSection />
        </div>
      </main>
    </>
  );
}
