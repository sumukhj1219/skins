import { cn } from "@/lib/cn";

const motion =
  "transition-[background-color,color,box-shadow,transform] duration-200 ease-out-quint active:scale-[0.97] outline-none focus-visible:ring-2 focus-visible:ring-foreground/25";

export function badgeVariants({ selected = false }: { selected?: boolean } = {}) {
  return cn(
    "inline-flex items-center gap-2 rounded-sm px-4 py-2 text-sm font-medium",
    motion,
    selected
      ? "bg-badge text-foreground"
      : "text-foreground/70 hover:bg-badge/60 hover:text-foreground",
  );
}

export function navButton({ square = false }: { square?: boolean } = {}) {
  return cn(
    "inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-badge text-sm text-foreground/75 shadow-badge hover:text-foreground hover:brightness-[0.97] active:shadow-badge-pressed dark:hover:brightness-110",
    motion,
    square ? "w-9" : "px-3",
  );
}
