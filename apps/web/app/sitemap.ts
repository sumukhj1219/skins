import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// One page to index. The raw theme files under /t/ are downloads, marked
// noindex in their route, so they're left out.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "weekly", priority: 1 }];
}
