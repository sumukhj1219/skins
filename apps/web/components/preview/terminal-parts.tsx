import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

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
