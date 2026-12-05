import type { TargetId } from "@skins/themes/adapters";
import type { ReactNode } from "react";
import { badgeVariants } from "@/components/ui/badge";
import { SlidingHighlight } from "@/components/ui/sliding-highlight";
import { brands } from "@/lib/brands";
import type { ClassicBadge, ThemeStrips } from "@/lib/classics";
import { cn } from "@/lib/cn";

type Mode = "dark" | "light";

// No hooks, so the server can render it as the Suspense fallback.
export function BrandBadges({
  themeIds,
  classics,
  strips,
  mode = "dark",
  target = "t3-code",
  selected,
  onSelect,
}: {
  themeIds: string[];
  classics: ClassicBadge[];
  strips: ThemeStrips;
  mode?: Mode;
  /** The previewed tool: strips show the colors that tool uses. */
  target?: TargetId;
  selected?: string;
  onSelect?: (id: string) => void;
}) {
  const option = (id: string, label: string, available = true) => (
    <li key={id}>
      <ThemeOption
        id={id}
        selected={available && id === selected}
        available={available}
        onClick={available && onSelect ? () => onSelect(id) : undefined}
      >
        <Strip colors={strips[id]?.[target][mode]} />
        {label}
      </ThemeOption>
    </li>
  );

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="relative flex flex-col items-center gap-12 sm:gap-14"
    >
      {/* Shared backgrounds that glide between badges, across both groups. */}
      <SlidingHighlight selected={selected} />
      <Group label="Brands">
        {brands.map(({ icon, theme }) => option(theme, icon.title, themeIds.includes(theme)))}
      </Group>
      <Group label="Classics">{classics.map(({ id, name }) => option(id, name))}</Group>
    </div>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-5">
      <p className="text-xs tracking-[0.2em] text-muted uppercase">{label}</p>
      <ul className="flex max-w-5xl flex-wrap justify-center gap-1.5">{children}</ul>
    </div>
  );
}

function ThemeOption({
  id,
  selected,
  available,
  onClick,
  children,
}: {
  id: string;
  selected: boolean;
  available: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-disabled={!available}
      data-highlight-id={id}
      title={available ? undefined : "Theme coming soon"}
      onClick={onClick}
      className={cn(
        badgeVariants({ selected, bare: true }),
        !available && "cursor-default opacity-40",
      )}
    >
      {children}
    </button>
  );
}

// A row of the theme's own colors, sized in em so it matches the label's
// font size; a neutral placeholder for themes not built yet. The faint
// outline keeps a background swatch visible when it matches the page.
function Strip({ colors }: { colors?: string[] }) {
  return (
    <span
      aria-hidden
      className="flex h-[1em] w-[1.75em] shrink-0 overflow-hidden rounded-[3px] outline outline-1 -outline-offset-1 outline-foreground/10"
    >
      {(colors ?? ["var(--line)"]).map((c, i) => (
        <span key={i} className="flex-1" style={{ background: c }} />
      ))}
    </span>
  );
}
