import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Badge styles, shared by the brand badges and the preview tabs. Plain text by
 * default; the muted badge fill appears on hover (lighter) and when selected.
 */
export function badgeVariants({ selected = false }: { selected?: boolean } = {}) {
  return cn(
    "inline-flex items-center gap-2 rounded-sm px-4 py-2 text-sm font-medium transition-colors",
    selected
      ? "bg-badge text-foreground"
      : "text-foreground/70 hover:bg-badge/60 hover:text-foreground",
  );
}

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Shown before the label, e.g. a logo. */
  icon?: ReactNode;
  selected?: boolean;
};

export function Badge({ icon, selected, className, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ selected }), className)} {...props}>
      {icon}
      {children}
    </span>
  );
}
