import { Logo } from "@/components/logo";
import { cn } from "@/lib/cn";
import { siteName } from "@/lib/site";

/**
 * The mark beside the name, sized by the surrounding font. `compact` is the
 * small header and footer lockup, where a cap-height mark would look tiny.
 */
export function Wordmark({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex",
        compact ? "items-center gap-2" : "items-baseline gap-[0.14em]",
        className,
      )}
    >
      <Logo className={compact ? "h-[1.1rem]" : undefined} />
      {siteName}
    </span>
  );
}
