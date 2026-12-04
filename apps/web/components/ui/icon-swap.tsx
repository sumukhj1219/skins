import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Two icons in one slot; the inactive one fades out, shrinks and blurs. */
export function IconSwap({ show, a, b }: { show: "a" | "b"; a: ReactNode; b: ReactNode }) {
  const layer =
    "col-start-1 row-start-1 transition-[opacity,transform,filter] duration-300 ease-out-quint";
  const hidden = "scale-50 opacity-0 blur-[2px]";
  return (
    <span className="grid place-items-center" aria-hidden>
      <span className={cn(layer, show !== "a" && hidden)}>{a}</span>
      <span className={cn(layer, show !== "b" && hidden)}>{b}</span>
    </span>
  );
}
