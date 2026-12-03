import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteThemeScript } from "@/lib/site";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skins",
  description:
    "Themes for Claude Code, Codex CLI and T3 Code, inspired by dev brands and classic editor themes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} h-full antialiased`}
      // The theme script may add `dark` before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: siteThemeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
