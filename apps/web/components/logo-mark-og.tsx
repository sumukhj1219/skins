import { bladeLayers, LOGO_HEIGHT, LOGO_WIDTH } from "@/components/logo";
import { siteColors } from "@/lib/site-colors";

// Room around the mark for its cast shadow and glow, in viewBox units.
const PAD = 14;

/**
 * The steel-blade logo with literal colors, for ImageResponse (no CSS
 * variables there). The viewBox is padded so the shadow and glow aren't
 * clipped, and negative margins cancel the padding in layout, so `height`
 * is still the mark's own height.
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
