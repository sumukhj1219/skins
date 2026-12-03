import type { SimpleIcon } from "simple-icons";
import {
  siAstro,
  siBun,
  siClaude,
  siClerk,
  siCloudflare,
  siDeno,
  siDiscord,
  siFigma,
  siFirebase,
  siFramer,
  siGhostty,
  siGithub,
  siLinear,
  siMongodb,
  siNeon,
  siNetlify,
  siNextdotjs,
  siNotion,
  siPrisma,
  siRailway,
  siRaycast,
  siSentry,
  siSpotify,
  siStripe,
  siSupabase,
  siTailwindcss,
  siVercel,
  siWarp,
} from "simple-icons";

// Brand logos come from Simple Icons (https://simpleicons.org).
const brands: SimpleIcon[] = [
  siSupabase,
  siVercel,
  siClaude,
  siGithub,
  siLinear,
  siStripe,
  siRaycast,
  siFigma,
  siNotion,
  siDiscord,
  siSpotify,
  siCloudflare,
  siNetlify,
  siNextdotjs,
  siTailwindcss,
  siPrisma,
  siFirebase,
  siRailway,
  siSentry,
  siFramer,
  siBun,
  siDeno,
  siNeon,
  siClerk,
  siWarp,
  siGhostty,
  siAstro,
  siMongodb,
];

// Near-black logos (Vercel, Next.js, ...) would vanish on a dark badge, so in
// dark mode they switch to the text color.
function isNearBlack(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
}

export function BrandBadges() {
  return (
    <ul className="flex max-w-5xl flex-wrap justify-center gap-3">
      {brands.map((brand) => (
        <li
          key={brand.slug}
          className="flex items-center gap-2 rounded-sm bg-badge px-4 py-2 text-sm font-medium"
        >
          <svg
            role="img"
            viewBox="0 0 24 24"
            className={`size-4 shrink-0 fill-(--brand) ${
              isNearBlack(brand.hex) ? "dark:fill-current" : ""
            }`}
            style={{ "--brand": `#${brand.hex}` } as React.CSSProperties}
            aria-hidden
          >
            <path d={brand.path} />
          </svg>
          {brand.title}
        </li>
      ))}
    </ul>
  );
}
