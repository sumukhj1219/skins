import { cn } from "@/lib/cn";

const motion =
  "transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out-quint active:scale-[0.97] outline-none focus-visible:ring-2 focus-visible:ring-foreground/25";

/**
 * `bare` drops the badge's own background and border, for groups where a
 * shared SlidingHighlight draws them instead; only the text color changes.
 */
export function badgeVariants({
  selected = false,
  bare = false,
}: { selected?: boolean; bare?: boolean } = {}) {
  return cn(
    "inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium",
    motion,
    bare
      ? cn("relative border-transparent", selected ? "text-foreground" : "text-muted hover:text-foreground")
      : selected
        ? "border-badge-border bg-badge text-foreground"
        : "border-transparent text-muted hover:border-badge-border hover:bg-badge hover:text-foreground active:border-badge-border active:bg-badge",
  );
}

export function navButton({ square = false }: { square?: boolean } = {}) {
  return cn(
    // No fill, outline or shadow at rest, so it sits flush on the page; a
    // faint fill appears only on hover.
    "inline-flex h-9 items-center justify-center gap-2 rounded-lg text-sm text-muted hover:bg-badge hover:text-foreground",
    motion,
    square ? "w-9" : "px-3",
  );
}
