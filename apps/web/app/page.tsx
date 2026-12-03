import { PaintBrushIcon } from "@phosphor-icons/react/ssr";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center gap-3">
      <PaintBrushIcon size={28} weight="duotone" aria-hidden />
      <h1 className="text-2xl font-semibold tracking-tight">Skins</h1>
    </main>
  );
}
