import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { macFontStack } from "./fonts";

/** macOS window buttons: close, minimize, zoom. */
const trafficLights = [
  { fill: "#ff5f57", rim: "#e0443e" },
  { fill: "#febc2e", rim: "#dea123" },
  { fill: "#28c840", rim: "#1aab29" },
];

/**
 * A macOS-style window: traffic lights, title bar and a soft window shadow.
 * Colors come from the preview theme.
 */
export function WindowFrame({
  title,
  titleBar,
  seamless = false,
  children,
}: {
  title?: string;
  /** Replaces the centered title, for apps with their own title bar. */
  titleBar?: ReactNode;
  /** Title bar in the content's background with no divider, as terminals draw it. */
  seamless?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className="flex h-full flex-col overflow-hidden border border-(--p-surface-border) bg-(--p-surface-base) text-(--p-text-primary) shadow-[0_24px_64px_-12px_rgb(0_0_0/0.45),0_0_0_0.5px_rgb(0_0_0/0.4)]"
      style={{ fontFamily: macFontStack }}
    >
      <div
        className={cn(
          "relative flex h-[38px] shrink-0 items-center pr-3 pl-[13px]",
          !seamless && "border-b border-(--p-surface-border) bg-(--p-surface-sunken)",
        )}
      >
        <div className="relative z-10 flex gap-2" aria-hidden>
          {trafficLights.map(({ fill, rim }) => (
            <span
              key={fill}
              className="size-3 rounded-full"
              style={{ backgroundColor: fill, boxShadow: `inset 0 0 0 0.5px ${rim}` }}
            />
          ))}
        </div>
        {titleBar ?? (
          <p className="absolute inset-x-24 truncate text-center text-[13px] text-(--p-text-muted)">
            {title}
          </p>
        )}
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}
