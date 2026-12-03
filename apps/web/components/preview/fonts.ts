import { Inter, JetBrains_Mono } from "next/font/google";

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


/** Ghostty's default font. Regular only: previews never use bold or italic. */
export const ghosttyMono = JetBrains_Mono({
  variable: "--font-ghostty-mono",
  subsets: ["latin"],
  weight: "400",
});
