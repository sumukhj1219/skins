import { cacheLife } from "next/cache";
import { repoUrl } from "@/lib/site";

/**
 * The repository's star count, cached for hours so the page stays static.
 * Returns null if GitHub can't be reached or the repo doesn't exist yet.
 */
export async function getStarCount(): Promise<number | null> {
  "use cache";
  cacheLife("hours");
  const repo = new URL(repoUrl).pathname.slice(1);
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return null;
    const { stargazers_count } = (await res.json()) as { stargazers_count?: number };
    return typeof stargazers_count === "number" ? stargazers_count : null;
  } catch {
    return null;
  }
}
