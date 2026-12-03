"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { badgeVariants } from "@/components/ui/badge";

export type TargetPanel = { id: string; label: string; content: ReactNode };

/**
 * Tabs for switching between preview targets. Every panel is rendered once and
 * hidden when inactive, so switching is instant.
 */
export function TargetTabs({
  panels,
  active,
  onChange,
  trailing,
  footer,
}: {
  panels: TargetPanel[];
  active: string;
  onChange: (id: string) => void;
  /** Extra controls at the end of the tab row (e.g. the mode toggle). */
  trailing?: ReactNode;
  /** A line under the tab row (e.g. install instructions). */
  footer?: ReactNode;
}) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent, index: number) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + panels.length) % panels.length;
    onChange(panels[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
      <div role="tablist" aria-label="Preview target" className="contents">
        {panels.map((panel, i) => {
          const selected = panel.id === active;
          return (
            <button
              key={panel.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${panel.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${panel.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(panel.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={badgeVariants({ selected })}
            >
              {panel.label}
            </button>
          );
        })}
      </div>
      {trailing}
      </div>
      {footer}
      </div>

      {panels.map((panel) => (
        <div
          key={panel.id}
          id={`panel-${panel.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${panel.id}`}
          hidden={panel.id !== active}
          className="h-[720px] w-full"
        >
          {panel.content}
        </div>
      ))}
    </div>
  );
}
