"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import { ToolLogo } from "./tool-logo";

export type TargetPanel = {
  id: string;
  label: string;
  content: ReactNode;
  /**
   * A terminal grid doesn't reflow. On phones the window keeps its desktop
   * size and runs off the right and bottom of the screen, clipped and faded.
   */
  bleed?: boolean;
};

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
  trailing?: ReactNode;
  footer?: ReactNode;
}) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const activeIndex = panels.findIndex((p) => p.id === active);
  const pill = usePill(listRef, tabRefs, activeIndex);

  function onKeyDown(event: KeyboardEvent, index: number) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + panels.length) % panels.length;
    onChange(panels[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="flex w-full flex-col items-center gap-10 sm:gap-8">
      <div className="flex max-w-full flex-col items-center gap-5 sm:gap-6">
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          <div
            ref={listRef}
            role="tablist"
            aria-label="Preview target"
            className="relative flex items-center justify-center gap-1 sm:gap-2"
          >
            {/* One highlight that slides to the selected tab. */}
            {pill && (
              <span
                aria-hidden
                className={cn(
                  "absolute top-0 left-0 rounded-xl bg-badge",
                  pill.animate && "transition-[transform,width,height] duration-300 ease-out-quint",
                )}
                style={pill.style}
              />
            )}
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
                  className={cn(
                    badgeVariants({ selected: selected && !pill }),
                    "relative max-sm:px-3",
                    selected && "text-foreground hover:bg-transparent",
                  )}
                >
                  <ToolLogo tool={panel.id} />
                  {/* Phones show the logo alone; the name stays for screen readers. */}
                  <span className="max-sm:sr-only">{panel.label}</span>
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
          data-preview
          className={cn(
            "w-full",
            panel.bleed
              ? "max-md:-mr-4 max-md:h-[560px] max-md:w-[calc(100%+1rem)] max-md:overflow-hidden max-md:mask-r-from-75% max-md:mask-b-from-80% md:h-[720px]"
              : "h-[560px] sm:h-[720px]",
          )}
        >
          {panel.bleed ? (
            <div className="h-[720px] max-md:w-[880px]">{panel.content}</div>
          ) : (
            panel.content
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Position of the sliding highlight under the selected tab. Measured before
 * paint, and again when the tabs resize (e.g. once the font loads). The first
 * placement doesn't animate, so it never slides in from the corner.
 */
function usePill(
  listRef: React.RefObject<HTMLDivElement | null>,
  tabRefs: React.RefObject<(HTMLButtonElement | null)[]>,
  index: number,
) {
  const [pill, setPill] = useState<{ style: CSSProperties; animate: boolean } | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const tab = tabRefs.current[index];
      if (!tab) return;
      setPill((previous) => ({
        animate: previous !== null,
        style: {
          width: tab.offsetWidth,
          height: tab.offsetHeight,
          transform: `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`,
        },
      }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [listRef, tabRefs, index]);

  return pill;
}
