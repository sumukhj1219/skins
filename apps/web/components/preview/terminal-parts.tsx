import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * One row of a terminal diff: line number, sign and code. Added and removed
 * rows get a full-width background; the code keeps its syntax colors.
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
        sign === "-" && "bg-(--p-diff-removedBg)",
      )}
    >
      <span
        className={cn(
          "w-8 shrink-0 text-right",
          sign === "+" && "text-(--p-diff-addedText)",
          sign === "-" && "text-(--p-diff-removedText)",
          sign === " " && "text-(--p-text-subtle)",
        )}
      >
        {line}
      </span>
      <span
        className={cn(
          "w-5 shrink-0 text-center",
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
