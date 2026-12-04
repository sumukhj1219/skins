import { themes } from "@skins/themes";
import { adapters, isTarget } from "@skins/themes/adapters";

export function generateStaticParams() {
  return themes.flatMap((theme) =>
    Object.keys(adapters).flatMap((target) =>
      (["dark", "light"] as const).map((mode) => ({ theme: theme.id, target, mode })),
    ),
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/t/[theme]/[target]/[mode]">,
) {
  const { theme: id, target, mode } = await params;
  const theme = themes.find((t) => t.id === id);
  if (!theme || !isTarget(target) || (mode !== "dark" && mode !== "light")) {
    return new Response("Not found. See /llms.txt for the available themes.\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const file = adapters[target](theme, mode);
  const type = file.mimeType === "application/octet-stream" ? "text/plain" : file.mimeType;
  return new Response(file.content, {
    headers: {
      "Content-Type": `${type}; charset=utf-8`,
      "Content-Disposition": `inline; filename="${file.filename}"`,
      // Raw theme files are for tools and downloads, not search results.
      "X-Robots-Tag": "noindex",
    },
  });
}
