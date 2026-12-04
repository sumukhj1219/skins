import type { MetadataRoute } from "next";
import { siteDescription, siteName } from "@/lib/site";
import { siteColors } from "@/lib/site-colors";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: siteColors.background,
    theme_color: siteColors.background,
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
