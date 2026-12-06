import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Row height of the terminal grid; matches leading-[19px] on the container. */
const ROW = "h-[19px]";

export function Row({
  indent = 0,
  className,
  children,
}: {
  indent?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <p
      className={cn("shrink-0", className)}
      style={indent ? { paddingLeft: `${indent}ch` } : undefined}
    >
      {children}
    </p>
  );
}

export function Blank() {
  return <p className={cn(ROW, "shrink-0")} aria-hidden />;
}

export function Cursor() {
  return <span className="inline-block h-[15px] w-[1ch] translate-y-[3px] bg-(--p-text-primary)" />;
}
