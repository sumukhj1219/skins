import type { SimpleIcon } from "simple-icons";
import {
  siAstro,
  siBun,
  siClaude,
  siClerk,
  siCloudflare,
  siDeno,
  siDocker,
  siFirebase,
  siFlydotio,
  siGithub,
  siMongodb,
  siNeon,
  siNetlify,
  siNextdotjs,
  siPlanetscale,
  siPrisma,
  siRailway,
  siSentry,
  siStripe,
  siSupabase,
  siTailwindcss,
  siUpstash,
  siVercel,
  siWarp,
} from "simple-icons";

export type Brand = {
  icon: SimpleIcon;
  /** The id of this brand's theme in @skins/themes. */
  theme: string;
};

/**
 * Developer and infrastructure brands shown on the landing page; each badge
 * picks its theme. Logos come from Simple Icons.
 */
export const brands: Brand[] = [
  { icon: siSupabase, theme: "supabase" },
  { icon: siVercel, theme: "vercel" },
  { icon: siClaude, theme: "claude" },
  { icon: siGithub, theme: "github" },
  { icon: siCloudflare, theme: "cloudflare" },
  { icon: siNetlify, theme: "netlify" },
  { icon: siRailway, theme: "railway" },
  { icon: siFlydotio, theme: "fly" },
  { icon: siDocker, theme: "docker" },
  { icon: siStripe, theme: "stripe" },
  { icon: siNextdotjs, theme: "nextjs" },
  { icon: siTailwindcss, theme: "tailwind" },
  { icon: siPrisma, theme: "prisma" },
  { icon: siFirebase, theme: "firebase" },
  { icon: siNeon, theme: "neon" },
  { icon: siPlanetscale, theme: "planetscale" },
  { icon: siUpstash, theme: "upstash" },
  { icon: siMongodb, theme: "mongodb" },
  { icon: siSentry, theme: "sentry" },
  { icon: siClerk, theme: "clerk" },
  { icon: siBun, theme: "bun" },
  { icon: siDeno, theme: "deno" },
  { icon: siAstro, theme: "astro" },
  { icon: siWarp, theme: "warp" },
];
