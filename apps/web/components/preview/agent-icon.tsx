import { OpenAiLogoIcon } from "@phosphor-icons/react/ssr";
import type { SimpleIcon } from "simple-icons";
import { siClaude, siGooglegemini, siMeta } from "simple-icons";
import { cn } from "@/lib/cn";

export type Agent = "claude" | "codex" | "gemini" | "muse";

/** Agent logos keep their own colors: they identify the agent, not the theme. */
const logos: Record<Exclude<Agent, "codex">, { icon: SimpleIcon; color: string }> = {
  claude: { icon: siClaude, color: "#d97757" },
  gemini: { icon: siGooglegemini, color: "#5b8def" },
  muse: { icon: siMeta, color: "#0a7cff" },
};

export function AgentIcon({ agent, className }: { agent: Agent; className?: string }) {
  if (agent === "codex") {
    return (
      <OpenAiLogoIcon
        aria-hidden
        className={cn("size-3.5 shrink-0 text-(--p-text-muted)", className)}
      />
    );
  }
  const { icon, color } = logos[agent];
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("size-3.5 shrink-0", className)}
      style={{ fill: color }}
    >
      <path d={icon.path} />
    </svg>
  );
}
