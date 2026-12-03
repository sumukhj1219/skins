import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Badge styles, shared with anything that should look like a badge (for
 * example the preview target tabs).
 */
export function badgeVariants({ selected = false }: { selected?: boolean } = {}) {
  return cn(
    "inline-flex items-center gap-2 rounded-sm px-4 py-2 text-sm font-medium",
    selected ? "bg-foreground text-background" : "bg-badge text-foreground",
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
