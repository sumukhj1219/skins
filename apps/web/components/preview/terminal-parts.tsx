import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * One row of a terminal diff, laid out on the character grid: a 4-column line
 * number, the sign, then the code. Changed rows get a full-width background.
 * Removed rows are plain text, as in Claude Code; context and added rows keep
 * their syntax colors.
 */
export function DiffRow({
  line,
  sign,
  children,
}: {
  line: number;
  sign: " " | "+" | "-";
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex whitespace-pre",
        sign === "+" && "bg-(--p-diff-addedBg)",
        sign === "-" && "bg-(--p-diff-removedBg) text-(--p-text-primary)",
      )}
    >
      <span
        className={cn(
          "w-[4ch] shrink-0 text-right",
          sign === "+" && "text-(--p-diff-addedText)",
          sign === "-" && "text-(--p-diff-removedText)",
          sign === " " && "text-(--p-text-subtle)",
        )}
      >
        {line}
      </span>
      <span
        className={cn(
          "w-[3ch] shrink-0 text-center",
          sign === "+" && "text-(--p-diff-addedText)",
          sign === "-" && "text-(--p-diff-removedText)",
        )}
      >
        {sign}
      </span>
      <span>{children}</span>
    </div>
  );
}

/** Row height of the terminal grid; matches leading-[19px] on the container. */
export const ROW = "h-[19px]";

/** One terminal row, optionally indented by whole characters. */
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
    <p className={cn("shrink-0", className)} style={indent ? { paddingLeft: `${indent}ch` } : undefined}>
      {children}
    </p>
  );
}

/** An empty row, used to separate blocks. */
export function Blank() {
  return <p className={cn(ROW, "shrink-0")} aria-hidden />;
}

/** A block cursor. */
export function Cursor() {
  return (
    <span className="inline-block h-[15px] w-[1ch] translate-y-[3px] bg-(--p-text-primary)" />
  );
}
