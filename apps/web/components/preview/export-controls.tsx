"use client";

import { CheckIcon, CopyIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import type { Theme, ThemeMode } from "@skins/themes";
import { adapters, isTarget, type ThemeFile } from "@skins/themes/adapters";
import { useEffect, useState } from "react";
import { badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

/** The selected theme, converted for the selected tool. */
export function useThemeFile(theme: Theme, mode: ThemeMode, target: string) {
  return isTarget(target) ? adapters[target](theme, mode) : undefined;
}

/** Copy and Download buttons for the converted theme file. */
export function ExportButtons({ file }: { file: ThemeFile }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  // A new file (other theme, mode or tool) clears the "Copied" state.
  const [lastFile, setLastFile] = useState(file);
  if (lastFile !== file) {
    setLastFile(file);
    setCopied(false);
  }

  async function copy() {
    await navigator.clipboard.writeText(file.content);
    setCopied(true);
  }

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
        {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        {copied ? "Copied" : "Copy"}
      </button>
      <button type="button" onClick={download} className={button} title={file.filename}>
        <DownloadSimpleIcon size={16} />
        Download
      </button>
    </>
  );
}

/** One line on where the file goes and how to turn it on. */
export function InstallHint({ file }: { file: ThemeFile }) {
  const { path, then } = file.install;
  return (
    <p className="text-center text-sm text-balance text-foreground/60">
      {path ? (
        <>
          Save to <Code>{path}</Code>, then {then}.
        </>
      ) : (
        <>{then.charAt(0).toUpperCase() + then.slice(1)}.</>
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
