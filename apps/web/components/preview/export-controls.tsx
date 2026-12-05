"use client";

import { CheckIcon, CopyIcon, TerminalIcon } from "@phosphor-icons/react";
import type { Theme, ThemeMode } from "@skins/themes";
import { adapters, isTarget, type ThemeFile } from "@skins/themes/adapters";
import { useEffect, useState } from "react";
import { badgeVariants } from "@/components/ui/badge";
import { IconSwap } from "@/components/ui/icon-swap";
import { cn } from "@/lib/cn";
import { cliCommand } from "@/lib/site";

export function useThemeFile(theme: Theme, mode: ThemeMode, target: string, gradient = false) {
  return isTarget(target) ? adapters[target](theme, mode, { gradient }) : undefined;
}

/** Copies text and shows "Copied" briefly; a new `source` clears it. */
function useCopy(text: string, source: unknown) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const [lastSource, setLastSource] = useState(source);
  if (lastSource !== source) {
    setLastSource(source);
    setCopied(false);
  }

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
  }

  return { copied, copy };
}

function CopyIconSwap({ copied }: { copied: boolean }) {
  return (
    <IconSwap show={copied ? "b" : "a"} a={<CopyIcon size={16} />} b={<CheckIcon size={16} />} />
  );
}

/**
 * The one-line CLI install: it covers every tool the CLI finds, so one theme
 * matches everywhere.
 */
export function InstallCommand({
  theme,
  mode,
  gradient = false,
}: {
  theme: Theme;
  mode: ThemeMode;
  /** Ask for gradients: the CLI gives them to the tools that have one. */
  gradient?: boolean;
}) {
  const command = cliCommand(theme.id, mode, gradient);
  const { copied, copy } = useCopy(command, command);
  return (
    <div className="flex max-w-full items-center gap-1 rounded-xl border border-badge-border bg-badge py-1 pr-1 pl-3">
      <TerminalIcon size={16} aria-hidden className="shrink-0 text-muted" />
      <code className="min-w-0 overflow-x-auto px-2 font-mono text-sm whitespace-nowrap text-foreground">
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy install command"}
        title="Copy command"
        className={cn(badgeVariants(), "h-8 shrink-0 px-2.5")}
      >
        <CopyIconSwap copied={copied} />
      </button>
    </div>
  );
}

/**
 * Installing without the CLI: links to the theme file (and Ghostty's gradient
 * image), where to save them, and what to do next.
 */
export function InstallHint({ file, href }: { file: ThemeFile; href: string }) {
  const { path, then } = file.install;
  const link = (url: string, filename: string) => (
    <a
      href={url}
      download={filename}
      className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
    >
      {filename}
    </a>
  );
  const theme = link(href, file.filename);
  const folder = path?.slice(0, path.lastIndexOf("/") + 1);
  return (
    <details className="group flex max-w-2xl flex-col items-center text-center text-sm/6 text-foreground/60">
      <summary className="cursor-pointer list-none text-muted transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
        Install manually
      </summary>
      <p className="mt-2 text-balance">
        Download {theme}
        {file.image && <> and {link(`${href}.png`, file.image.filename)}</>}
        {path && (
          <>
            {" "}
            into <Code>{folder ?? path}</Code>
          </>
        )}
        , then {then}.
      </p>
    </details>
  );
}

function Code({ children }: { children: string }) {
  return (
    <code className="rounded-sm bg-badge px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
      {children}
    </code>
  );
}
