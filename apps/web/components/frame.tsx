import { cn } from "@/lib/cn";

// The page column: a fixed max width framed by vertical rails on wider screens.
export const column = "mx-auto w-full max-w-7xl border-line md:border-x";

// A small square marking where a horizontal line meets a rail.
function Corner({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute top-[-0.5px] z-10 hidden size-2.5 -translate-y-1/2 rounded-[2px] border border-line bg-background md:block",
        side === "left" ? "left-[-0.5px] -translate-x-1/2" : "right-[-0.5px] translate-x-1/2",
      )}
    />
  );
}

// A horizontal line across the column, with a square on each rail.
export function Divider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative border-t border-line", className)}>
      <Corner side="left" />
      <Corner side="right" />
    </div>
  );
}

// A column-width box whose top edge carries the corner squares, for lines
// drawn by an element outside the column (e.g. the full-width navbar border).
export function CornerRow() {
  return (
    <div aria-hidden className="relative mx-auto h-0 w-full max-w-7xl">
      <Corner side="left" />
      <Corner side="right" />
    </div>
  );
}
