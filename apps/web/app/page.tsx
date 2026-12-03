import { themes } from "@skins/themes";
import { Suspense } from "react";
import { BrandBadges } from "@/components/brand-badges";
import { Navbar } from "@/components/navbar";
import { PreviewSection } from "@/components/preview";
import { ThemeBadges } from "@/components/theme-badges";
import { classics } from "@/lib/classics";

const themeIds = themes.map((t) => t.id);

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col items-center px-6 pt-24 pb-32 sm:pt-32">
        <section className="flex flex-col items-center gap-6 text-center">
          <h1 className="animate-enter text-6xl leading-none tracking-tighter sm:text-7xl">
            Skins
          </h1>
          <p
            className="animate-enter max-w-lg text-base leading-relaxed text-balance text-foreground/70 sm:text-lg"
            style={{ animationDelay: "80ms" }}
          >
            Themes for Claude Code, Codex CLI and T3 Code, inspired by the
            tools you build with and the classics you love.
          </p>
        </section>
        <section
          aria-label="Themes"
          className="animate-enter mt-16"
          style={{ animationDelay: "160ms" }}
        >
          <Suspense fallback={<BrandBadges themeIds={themeIds} classics={classics} />}>
            <ThemeBadges themeIds={themeIds} classics={classics} />
          </Suspense>
        </section>
        <div
          className="animate-enter mt-32 flex w-full justify-center"
          style={{ animationDelay: "240ms" }}
        >
          <PreviewSection />
        </div>
      </main>
    </>
  );
}
