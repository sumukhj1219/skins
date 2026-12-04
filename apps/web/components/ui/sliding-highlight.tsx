"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";

type Box = { x: number; y: number; w: number; h: number };
type Pill = { box: Box; visible: boolean; animate: boolean };

const ITEM = "[data-highlight-id]";

/**
 * Two shared backgrounds for a group of badges: one that slides to the
 * selected badge and one that follows the pointer between badges. Rendered as
 * the first child of a `relative` container whose badges carry
 * `data-highlight-id`; it measures them from the DOM, so the badges themselves
 * can stay server-rendered.
 */
export function SlidingHighlight({ selected }: { selected?: string }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState<Pill | null>(null);
  const [hover, setHover] = useState<Pill | null>(null);

  // Selected pill: placed before paint, re-measured when the layout reflows.
  useLayoutEffect(() => {
    const container = anchor.current?.parentElement;
    if (!container) return;
    const measure = () => {
      const el = selected
        ? container.querySelector<HTMLElement>(`[data-highlight-id="${selected}"]`)
        : null;
      setActive((prev) =>
        el
          ? { box: boxOf(el, container), visible: true, animate: prev?.visible ?? false }
          : prev && { ...prev, visible: false },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [selected]);

  // Hover pill: jumps into place when the pointer enters the group, then
  // slides from badge to badge, and fades out when the pointer leaves.
  useEffect(() => {
    const container = anchor.current?.parentElement;
    if (!container) return;
    const onOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const el = (event.target as Element).closest<HTMLElement>(ITEM);
      if (!el || el.getAttribute("aria-disabled") === "true") return;
      const box = boxOf(el, container);
      setHover((prev) => ({ box, visible: true, animate: prev?.visible ?? false }));
    };
    const onLeave = () => setHover((prev) => prev && { ...prev, visible: false });
    container.addEventListener("pointerover", onOver);
    container.addEventListener("pointerleave", onLeave);
    return () => {
      container.removeEventListener("pointerover", onOver);
      container.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <span ref={anchor} aria-hidden className="hidden" />
      {hover && <PillShape pill={hover} className="border border-badge-border bg-badge" />}
      {active && <PillShape pill={active} className="border border-badge-border bg-badge" />}
    </>
  );
}

function PillShape({ pill, className }: { pill: Pill; className: string }) {
  const { box, visible, animate } = pill;
  const style: CSSProperties = {
    width: box.w,
    height: box.h,
    transform: `translate(${box.x}px, ${box.y}px)`,
    opacity: visible ? 1 : 0,
  };
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 left-0 rounded-xl",
        animate
          ? "transition-[transform,width,height,opacity] duration-300 ease-out-quint"
          : "transition-opacity duration-200 ease-out-quint",
        className,
      )}
      style={style}
    />
  );
}

function boxOf(el: HTMLElement, container: HTMLElement): Box {
  const r = el.getBoundingClientRect();
  const c = container.getBoundingClientRect();
  return { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height };
}
