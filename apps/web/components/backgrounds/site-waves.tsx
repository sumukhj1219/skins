import LineWaves from "@/components/backgrounds/line-waves";
import { cn } from "@/lib/cn";

/**
 * The site's Line Waves backdrop, shared by the hero and footer so both read
 * the same. Fills its nearest positioned ancestor (which should `isolate`) and
 * fades out toward `fade`, the edge that meets the rest of the page.
 */
export function SiteWaves({ fade }: { fade: "top" | "bottom" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10",
        fade === "bottom"
          ? "[mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
          : "[mask-image:linear-gradient(to_top,black_40%,transparent)]",
      )}
    >
      <LineWaves
        color1="#7a7a7a"
        color2="#4a4a4a"
        color3="#7a7a7a"
        brightness={0.3}
        opacity={0.45}
        lineCount={60}
        lineWidth={1}
        glow={0.25}
        speed={0.25}
        edgeFade={0.3}
        clickRipple={false}
      />
    </div>
  );
}
