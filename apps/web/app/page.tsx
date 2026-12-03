import { BrandBadges } from "@/components/brand-badges";
import { PreviewSection } from "@/components/preview";

export default function Home() {
  return (
    <>
      {/* Reserved space for the navbar. */}
      <header className="h-16 shrink-0" />
      <main className="flex flex-1 flex-col items-center px-6 pt-20 pb-24">
        <section className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-5xl font tracking-tight sm:text-6xl">
            Skins
          </h1>
          <p className="max-w-md text-sm font">
            Brand-inspired themes for your editor and terminal. Preview them,
            then download or install with one command.
          </p>
        </section>
        <section aria-label="Brands" className="mt-10">
          <BrandBadges />
        </section>
        <div className="mt-20 flex w-full justify-center">
          <PreviewSection />
        </div>
      </main>
    </>
  );
}
