import { cn } from "@/lib/cn";

/** Filled, rounded navbar buttons; `square` for icon-only ones. */
export function navButton({ square = false }: { square?: boolean } = {}) {
  return cn(
    "inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-badge text-sm text-foreground/75 transition-colors hover:bg-foreground/10 hover:text-foreground",
    square ? "w-9" : "px-3",
  );
}
