import type { ReactNode } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { badgeVariants } from "@/components/ui/badge";
import { brands } from "@/lib/brands";
import type { ClassicBadge } from "@/lib/classics";
import { cn } from "@/lib/cn";

type Mode = "dark" | "light";

/**
 * The theme picker: brand badges, then a row of classic editor themes. Brands
 * without a theme yet are dimmed.
 *
 * Has no hooks, so the server can render it as a static fallback and the
 * client version can render it with a selection.
 */
export function BrandBadges({
  themeIds,
  classics,
  mode = "dark",
  selected,
  onSelect,
}: {
  themeIds: string[];
  classics: ClassicBadge[];
  mode?: Mode;
  selected?: string;
  onSelect?: (id: string) => void;
}) {
  const option = (id: string, label: string, icon: ReactNode, available = true) => (
    <li key={id}>
      <ThemeOption
        selected={available && id === selected}
        available={available}
        onClick={available && onSelect ? () => onSelect(id) : undefined}
      >
        {icon}
        {label}
      </ThemeOption>
    </li>
  );

  return (
    <div role="radiogroup" aria-label="Theme" className="flex flex-col items-center gap-12">
      <ul className="flex max-w-5xl flex-wrap justify-center gap-2.5">
        {brands.map(({ icon, theme }) =>
          option(theme, icon.title, <BrandLogo icon={icon} />, themeIds.includes(theme)),
        )}
      </ul>

      <div className="flex flex-col items-center gap-4">
        <p className="text-xs tracking-[0.2em] text-foreground/50 uppercase">Classics</p>
        <ul className="flex max-w-5xl flex-wrap justify-center gap-2.5">
          {classics.map(({ id, name, swatch }) => option(id, name, <Swatch colors={swatch[mode]} />))}
        </ul>
      </div>
    </div>
  );
}

function ThemeOption({
  selected,
  available,
  onClick,
  children,
}: {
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
      title={available ? undefined : "Theme coming soon"}
      onClick={onClick}
      className={cn(badgeVariants({ selected }), !available && "cursor-default opacity-40")}
    >
      {children}
    </button>
  );
}

/** A dot split diagonally into the theme's background and accent. */
function Swatch({ colors: [background, accent] }: { colors: [string, string] }) {
  return (
    <span
      aria-hidden
      className="size-3.5 shrink-0 rounded-full ring-1 ring-foreground/15"
      style={{ background: `linear-gradient(135deg, ${background} 50%, ${accent} 50%)` }}
    />
  );
}
