"use client";

import { CheckIcon, CopyIcon, DownloadSimpleIcon, TerminalIcon } from "@phosphor-icons/react";
import type { Theme, ThemeMode } from "@skins/themes";
import { adapters, isTarget, type ThemeFile } from "@skins/themes/adapters";
import { useEffect, useState } from "react";
import { badgeVariants } from "@/components/ui/badge";
import { IconSwap } from "@/components/ui/icon-swap";
import { cn } from "@/lib/cn";
import { cliCommand } from "@/lib/site";

export function useThemeFile(theme: Theme, mode: ThemeMode, target: string) {
  return isTarget(target) ? adapters[target](theme, mode) : undefined;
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

export function ExportButtons({ file }: { file: ThemeFile }) {
  // A new file (other theme, mode or tool) clears the "Copied" state.
  const { copied, copy } = useCopy(file.content, file);

  function download() {
    const url = URL.createObjectURL(new Blob([file.content], { type: file.mimeType }));
    const link = Object.assign(document.createElement("a"), { href: url, download: file.filename });
    link.click();
    URL.revokeObjectURL(url);
  }

  const button = cn(badgeVariants(), "h-9 px-3");
  return (
    <>
      <button type="button" onClick={copy} className={button} aria-live="polite">
        <CopyIconSwap copied={copied} />
        {copied ? "Copied" : "Copy"}
      </button>
      <button type="button" onClick={download} className={button} title={file.filename}>
        <DownloadSimpleIcon size={16} />
        Download
      </button>
    </>
  );
}

/**
 * The one-line CLI install. By default it covers every tool the CLI finds,
 * so one theme matches everywhere; "Only <tool>" adds that tool's flag, for
 * people who mix themes across tools.
 */
export function InstallCommand({
  theme,
  mode,
  tool,
}: {
  theme: Theme;
  mode: ThemeMode;
  tool?: { id: string; label: string };
}) {
  const [onlyTool, setOnlyTool] = useState(false);
  const scoped = onlyTool && tool !== undefined;
  const command = cliCommand(theme.id, mode, scoped ? tool.id : undefined);
  const { copied, copy } = useCopy(command, command);
  const option = (selected: boolean) =>
    cn(badgeVariants({ selected }), "h-7 rounded-lg px-2.5 text-xs");

  // A fragment: the parent's install block spaces the switch, command and hint.
  return (
    <>
      {tool && (
        <div role="group" aria-label="Install for" className="flex items-center gap-1">
          <button
            type="button"
            aria-pressed={!scoped}
            onClick={() => setOnlyTool(false)}
            className={option(!scoped)}
          >
            All my tools
          </button>
          <button
            type="button"
            aria-pressed={scoped}
            onClick={() => setOnlyTool(true)}
            className={option(scoped)}
          >
            Only {tool.label}
          </button>
        </div>
      )}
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
    </>
  );
}

export function InstallHint({ file }: { file: ThemeFile }) {
  const { path, then } = file.install;
  return (
    <p className="text-center text-sm/6 text-balance text-foreground/60">
      {path ? (
        <>
          Or by hand: save to <Code>{path}</Code>, then {then}.
        </>
      ) : (
        <>Or by hand: {then}.</>
      )}
    </p>
  );
}

function Code({ children }: { children: string }) {
  return (
    <code className="rounded-sm bg-badge px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
      {children}
    </code>
  );
}
