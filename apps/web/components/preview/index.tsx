import { themes } from "@skins/themes";
import { Suspense } from "react";
import { ClaudeCodePreview } from "./claude-code-preview";
import { CodexCliPreview } from "./codex-cli-preview";
import { ghosttyMono, macFallback } from "./fonts";
import { GhosttyPreview } from "./ghostty-preview";
import { PreviewStudio } from "./preview-studio";
import { T3CodePreview } from "./t3-code-preview";
import type { TargetPanel } from "./target-tabs";

const panels: TargetPanel[] = [
  { id: "t3-code", label: "T3 Code", content: <T3CodePreview /> },
  { id: "claude-code", label: "Claude Code", content: <ClaudeCodePreview /> },
  { id: "ghostty", label: "Ghostty", content: <GhosttyPreview /> },
  { id: "codex-cli", label: "Codex CLI", content: <CodexCliPreview /> },
];

/**
 * Theme controls plus the themed preview. The selection comes from the URL,
 * so this region renders behind a Suspense boundary while the rest of the
 * page stays static.
 */
export function PreviewSection() {
  return (
    <section
      aria-label="Theme preview"
      className={`w-full max-w-7xl ${macFallback.variable} ${ghosttyMono.variable}`}
    >
      <Suspense fallback={<PreviewSkeleton />}>
        <PreviewStudio themes={themes} panels={panels} />
      </Suspense>
    </section>
  );
}

/** Reserves the studio's space so the page doesn't jump while it loads. */
function PreviewSkeleton() {
  return (
    <div aria-hidden className="flex flex-col items-center gap-8">
      <div className="h-9 w-[34rem] max-w-full rounded-sm bg-badge" />
      <div className="h-[720px] w-full bg-badge" />
    </div>
  );
}
