import { OpenAiLogoIcon } from "@phosphor-icons/react/ssr";
import type { SimpleIcon } from "simple-icons";
import { siClaude, siGhostty } from "simple-icons";
import { cn } from "@/lib/cn";

/** Each tool's logo, in the current text color, for the preview tabs. */
export function ToolLogo({ tool, className }: { tool: string; className?: string }) {
  const size = cn("size-4 shrink-0", className);
  if (tool === "codex-cli") return <OpenAiLogoIcon aria-hidden className={size} />;
  // T3 Code has no published mark; its sidebar sets "T3" in bold.
  if (tool === "t3-code") {
    return (
      <span
        aria-hidden
        className={cn(
          size,
          "grid place-items-center text-[11px] leading-none font-bold tracking-tight",
        )}
      >
        T3
      </span>
    );
  }
  const icon: SimpleIcon | undefined = { "claude-code": siClaude, ghostty: siGhostty }[tool];
  if (!icon) return null;
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn(size, "fill-current")}>
      <path d={icon.path} />
    </svg>
  );
}
