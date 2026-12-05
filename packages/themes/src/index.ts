import astro from "../themes/astro.json";
import ayu from "../themes/ayu.json";
import bun from "../themes/bun.json";
import catppuccin from "../themes/catppuccin.json";
import claude from "../themes/claude.json";
import cloudflare from "../themes/cloudflare.json";
import dracula from "../themes/dracula.json";
import everforest from "../themes/everforest.json";
import github from "../themes/github.json";
import gruvbox from "../themes/gruvbox.json";
import kanagawa from "../themes/kanagawa.json";
import mongodb from "../themes/mongodb.json";
import neon from "../themes/neon.json";
import night_owl from "../themes/night-owl.json";
import netlify from "../themes/netlify.json";
import noir from "../themes/noir.json";
import nord from "../themes/nord.json";
import one_dark from "../themes/one-dark.json";
import planetscale from "../themes/planetscale.json";
import prisma from "../themes/prisma.json";
import railway from "../themes/railway.json";
import rose_pine from "../themes/rose-pine.json";
import solarized from "../themes/solarized.json";
import stripe from "../themes/stripe.json";
import supabase from "../themes/supabase.json";
import tailwind from "../themes/tailwind.json";
import tokyo_night from "../themes/tokyo-night.json";
import vercel from "../themes/vercel.json";
import vesper from "../themes/vesper.json";
import warp from "../themes/warp.json";
import type { Theme } from "./schema";

export type { Theme, ThemeMode, ThemeTokens } from "./schema";
export { gradient, gradientBackground, type Gradient } from "./gradient.ts";

/**
 * All bundled themes: brands first (in badge order), then classics. The first
 * is the default. JSON imports type `category` as a plain string, so the list
 * is asserted as Theme[]; `pnpm check` validates every file against the schema.
 */
export const themes = [
  supabase,
  vercel,
  claude,
  github,
  cloudflare,
  netlify,
  railway,
  stripe,
  tailwind,
  prisma,
  neon,
  planetscale,
  mongodb,
  bun,
  astro,
  warp,
  vesper,
  noir,
  dracula,
  nord,
  gruvbox,
  tokyo_night,
  catppuccin,
  rose_pine,
  solarized,
  one_dark,
  kanagawa,
  everforest,
  ayu,
  night_owl,
] as Theme[];
