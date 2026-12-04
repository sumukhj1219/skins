import { bladeLayers, LOGO_HEIGHT, LOGO_WIDTH } from "@/components/logo";
import { siteColors } from "@/lib/site-colors";

// Room around the mark for its cast shadow and glow, in viewBox units.
const PAD = 14;

/**
 * The logo with literal colors for ImageResponse. The viewBox is padded so the
 * shadow and glow aren't clipped; negative margins cancel it out in layout.
 */
export function LogoMarkOg({ height }: { height: number }) {
  const scale = height / LOGO_HEIGHT;
  const pad = PAD * scale;
  return (
    <svg
      width={(LOGO_WIDTH + 2 * PAD) * scale}
      height={(LOGO_HEIGHT + 2 * PAD) * scale}
      viewBox={`${-PAD} ${-PAD} ${LOGO_WIDTH + 2 * PAD} ${LOGO_HEIGHT + 2 * PAD}`}
      style={{ margin: -pad }}
    >
      {bladeLayers("og", siteColors.logo)}
    </svg>
  );
}
