import { themes } from "@skins/themes";
import { Suspense } from "react";
import { SiteWaves } from "@/components/backgrounds/site-waves";
import { BrandBadges } from "@/components/brand-badges";
import { column, Divider } from "@/components/frame";
import { Footer } from "@/components/footer";
import { Logo } from "@/components/logo";
import { Navbar } from "@/components/navbar";
import { PreviewSection } from "@/components/preview";
import { ThemeBadges } from "@/components/theme-badges";
import { classics, themeStrips } from "@/lib/classics";
import { repoUrl, siteDescription, siteName, siteUrl } from "@/lib/site";

const themeIds = themes.map((t) => t.id);

// Structured data so search engines and AI tools know what the site offers.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      name: siteName,
      url: siteUrl,
      description: siteDescription,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Linux, Windows",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      license: "https://opensource.org/licenses/MIT",
      codeRepository: repoUrl,
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the payload can't close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      {/* The framed column holds the main content and the footer, so the rails
          run the full height of the page while the footer stays its own landmark. */}
      <div className={`${column} flex flex-1 flex-col`}>
        <main className="flex flex-1 flex-col">
          <section className="relative isolate flex flex-col items-center overflow-hidden px-4 pt-20 pb-20 text-center sm:px-6 sm:pt-32 sm:pb-28">
            {/* Animated line waves behind the title, faded out at the bottom. */}
            <SiteWaves fade="bottom" />
            <h1 className="animate-enter flex items-baseline gap-[0.14em] text-6xl leading-none tracking-tighter sm:text-7xl">
              <Logo />
              Skins
            </h1>
            <p
              className="animate-enter mt-9 max-w-xl text-base leading-relaxed text-balance text-foreground sm:mt-10 sm:text-lg"
              style={{ animationDelay: "120ms" }}
            >
              Themes for Claude Code, Codex CLI, T3 Code and Ghostty, inspired
              by the tools you build with and the classics you love.
            </p>
          </section>
          <Divider />
          <section
            id="themes"
            aria-labelledby="themes-heading"
            className="animate-enter flex scroll-mt-4 flex-col items-center px-6 py-16 sm:py-24"
            style={{ animationDelay: "160ms" }}
          >
            <header className="mb-10 text-center sm:mb-12">
              <h2
                id="themes-heading"
                className="text-3xl tracking-tight text-balance sm:text-4xl"
              >
                Choose a theme
              </h2>
            </header>
            <Suspense
              fallback={
                <BrandBadges
                  themeIds={themeIds}
                  classics={classics}
                  strips={themeStrips}
                />
              }
            >
              <ThemeBadges
                themeIds={themeIds}
                classics={classics}
                strips={themeStrips}
              />
            </Suspense>
          </section>
          <Divider />
          <div
            id="preview"
            className="animate-enter flex w-full scroll-mt-4 justify-center px-6 py-16 sm:py-24"
            style={{ animationDelay: "240ms" }}
          >
            <PreviewSection />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
