import { BrandBadges } from "@/components/brand-badges";

export default function Home() {
  return (
    <>
      {/* Reserved space for the navbar. */}
      <header className="h-16 shrink-0" />
      <main className="flex flex-1 flex-col items-center gap-12 px-6 pt-16 pb-24 text-center">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
            Skins
          </h1>
          <p className="max-w-md text-sm font-semibold text-foreground">
            Brand-inspired themes for your editor and terminal. Preview them,
            then download or install with one command.
          </p>
        </div>
        <BrandBadges />
      </main>
    </>
  );
}
