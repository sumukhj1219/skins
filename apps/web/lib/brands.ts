import type { SimpleIcon } from "simple-icons";
import {
  siAstro,
  siBun,
  siClaude,
  siCloudflare,
  siGithub,
  siMongodb,
  siNeon,
  siNetlify,
  siPlanetscale,
  siPrisma,
  siRailway,
  siStripe,
  siSupabase,
  siTailwindcss,
  siVercel,
  siWarp,
} from "simple-icons";

export type Brand = {
  icon: SimpleIcon;
  theme: string;
};

export const brands: Brand[] = [
  { icon: siSupabase, theme: "supabase" },
  { icon: siVercel, theme: "vercel" },
  { icon: siClaude, theme: "claude" },
  { icon: siGithub, theme: "github" },
  { icon: siCloudflare, theme: "cloudflare" },
  { icon: siNetlify, theme: "netlify" },
  { icon: siRailway, theme: "railway" },
  { icon: siStripe, theme: "stripe" },
  { icon: siTailwindcss, theme: "tailwind" },
  { icon: siPrisma, theme: "prisma" },
  { icon: siNeon, theme: "neon" },
  { icon: siPlanetscale, theme: "planetscale" },
  { icon: siMongodb, theme: "mongodb" },
  { icon: siBun, theme: "bun" },
  { icon: siAstro, theme: "astro" },
  { icon: siWarp, theme: "warp" },
];
