import type { TargetId } from "@skins/themes/adapters";
import type { CSSProperties, ReactNode } from "react";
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
  const groups = [
    {
      label: "Brands",
      items: brands.map(({ icon, theme }) => ({
        id: theme,
        label: icon.title,
        available: themeIds.includes(theme),
      })),
    },
    {
      label: "Classics",
      items: classics.map(({ id, name }) => ({ id, label: name, available: true })),
    },
  ];

  const option = (item: Item, { bare, copy = false }: { bare: boolean; copy?: boolean }) => (
    <ThemeOption
      id={item.id}
      bare={bare}
      selected={item.available && item.id === selected}
      available={item.available}
      copy={copy}
      onClick={item.available && onSelect ? () => onSelect(item.id) : undefined}
    >
      <Strip colors={strips[item.id]?.[target][mode]} />
      {item.label}
    </ThemeOption>
  );

  return (
    <div role="radiogroup" aria-label="Theme" className="w-full">
      {/* Wide screens: every badge at once, with shared backgrounds that glide
          between badges across both groups. */}
      <div className="relative hidden flex-col items-center gap-14 sm:flex">
        <SlidingHighlight selected={selected} />
        {groups.map((group) => (
          <Group key={group.label} label={group.label}>
            <ul className="flex max-w-5xl flex-wrap justify-center gap-1.5">
              {group.items.map((item) => (
                <li key={item.id}>{option(item, { bare: true })}</li>
              ))}
            </ul>
          </Group>
        ))}
      </div>

      {/* Phones: each group runs right to left in two endless rows; tap to
          pick. A touch (or hover) pauses the group; with reduced motion the
          rows scroll by hand. */}
      <div className="flex flex-col items-center gap-10 sm:hidden">
        {groups.map((group) => (
          <Group key={group.label} label={group.label}>
            <div className="group/marquee flex w-full flex-col gap-1 mask-x-from-85% mask-x-to-100%">
              {[0, 1].map((row) => {
                const items = group.items.filter((_, i) => i % 2 === row);
                return (
                  <div key={row} className="overflow-hidden motion-reduce:overflow-x-auto">
                    <div
                      className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused] group-active/marquee:[animation-play-state:paused] motion-reduce:animate-none"
                      // About 20px a second; the lower row starts half a badge on.
                      style={
                        {
                          "--marquee-duration": `${items.length * 6}s`,
                          animationDelay: row ? "-3s" : undefined,
                        } as CSSProperties
                      }
                    >
                      {[false, true].map((copy) => (
                        <ul key={String(copy)} aria-hidden={copy || undefined} className="flex">
                          {items.map((item) => (
                            <li key={item.id} className="pr-1">
                              {option(item, { bare: false, copy })}
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Group>
        ))}
      </div>
    </div>
  );
}

type Item = { id: string; label: string; available: boolean };

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex w-full flex-col items-center gap-4 sm:gap-5">
      <p className="text-xs font-medium text-muted sm:text-sm">{label}</p>
      {children}
    </div>
  );
}

/**
 * `bare` badges leave their background to the SlidingHighlight. A `copy` is
 * the marquee's second, decorative run: hidden from assistive tech and the
 * tab order, but still tappable.
 */
function ThemeOption({
  id,
  bare,
  copy,
  selected,
  available,
  onClick,
  children,
}: {
  id: string;
  bare: boolean;
  copy: boolean;
  selected: boolean;
  available: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role={copy ? undefined : "radio"}
      aria-checked={copy ? undefined : selected}
      aria-disabled={!available}
      tabIndex={copy ? -1 : undefined}
      data-highlight-id={bare ? id : undefined}
      title={available ? undefined : "Theme coming soon"}
      onClick={onClick}
      className={cn(
        badgeVariants({ selected, bare }),
        "whitespace-nowrap max-sm:gap-1.5 max-sm:rounded-lg max-sm:px-2.5 max-sm:py-1.5 max-sm:text-xs",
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
