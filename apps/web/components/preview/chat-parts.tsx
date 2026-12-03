import { MagnifyingGlassIcon } from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { FileIcon } from "./file-icon";

/* Pieces shared by the editor previews' title bars and AI chat panels. */

export function CommandCenter({ label }: { label: string }) {
  return (
    <div className="absolute inset-x-0 flex justify-center">
      <div className="flex h-[22px] w-full max-w-sm items-center justify-center gap-1.5 rounded-md border border-(--p-surface-border) bg-(--p-surface-base) text-xs text-(--p-text-muted)">
        <MagnifyingGlassIcon size={12} /> {label}
      </div>
    </div>
  );
}

export function ToolStep({ icon: StepIcon, children }: { icon: Icon; children: ReactNode }) {
  return (
    <li className="flex items-center gap-1.5">
      <StepIcon size={14} className="shrink-0" />
      <span className="flex items-center gap-1.5 truncate">{children}</span>
    </li>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-sm bg-(--p-surface-hover) px-1 py-px font-mono text-[11px] text-(--p-text-primary)">
      {children}
    </code>
  );
}

export function FileChip({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-sm border border-(--p-surface-border) px-1 text-(--p-text-primary)">
      <FileIcon name={name} className="w-3.5" />
      {name}
    </span>
  );
}
