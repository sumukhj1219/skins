"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

export type TargetPanel = { id: string; label: string; content: ReactNode };

/**
 * Tabs for switching between preview targets. Every panel is rendered once and
 * hidden when inactive, so switching is instant.
 */
export function TargetTabs({ panels }: { panels: TargetPanel[] }) {
  const [active, setActive] = useState(panels[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent, index: number) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + panels.length) % panels.length;
    setActive(panels[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div
        role="tablist"
        aria-label="Preview target"
        className="flex flex-wrap justify-center gap-2"
      >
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
              onClick={() => setActive(panel.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                badgeVariants({ selected }),
                "transition-colors",
                !selected && "hover:bg-foreground/10",
              )}
            >
              {panel.label}
            </button>
          );
        })}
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
