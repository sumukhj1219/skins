import type { CSSProperties } from "react";
import type { SimpleIcon } from "simple-icons";
import { cn } from "@/lib/cn";

// Near-black logos (Vercel, Next.js, ...) would vanish in dark mode, so there
// they switch to the text color.
function isNearBlack(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
}

/** A brand logo from Simple Icons, drawn in the brand's color. */
export function BrandLogo({
  icon,
  className,
}: {
  icon: SimpleIcon;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn(
        "size-4 shrink-0 fill-(--brand)",
        isNearBlack(icon.hex) && "dark:fill-current",
        className,
      )}
      style={{ "--brand": `#${icon.hex}` } as CSSProperties}
    >
      <path d={icon.path} />
    </svg>
  );
}
