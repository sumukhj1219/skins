import { IBM_Plex_Mono, IBM_Plex_Sans, Inter } from "next/font/google";

/**
 * Previews mimic macOS. On a Mac they use San Francisco (the system font);
 * elsewhere Inter, its closest open match, stands in.
 */
export const macFallback = Inter({
  variable: "--font-mac-fallback",
  subsets: ["latin"],
});

export const macFontStack =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", var(--font-mac-fallback), "Helvetica Neue", sans-serif';

/** Zed's own UI and buffer fonts (Zed Plex Sans / Mono are IBM Plex). */
export const zedSans = IBM_Plex_Sans({
  variable: "--font-zed-sans",
  subsets: ["latin"],
  weight: ["400"],
});

export const zedMono = IBM_Plex_Mono({
  variable: "--font-zed-mono",
  subsets: ["latin"],
  weight: ["400"],
});
