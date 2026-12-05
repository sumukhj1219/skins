import { themes } from "@skins/themes";
import { adapters, gradientTargets, isTarget } from "@skins/themes/adapters";

// The gradient variant of a theme file, for the tools that have one.
export function generateStaticParams() {
  return themes.flatMap((theme) =>
    gradientTargets.flatMap((target) =>
      (["dark", "light"] as const).map((mode) => ({ theme: theme.id, target, mode })),
    ),
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/t/[theme]/[target]/[mode]/gradient">,
) {
  const { theme: id, target, mode } = await params;
  const theme = themes.find((t) => t.id === id);
  if (
    !theme ||
    !isTarget(target) ||
    !gradientTargets.includes(target) ||
    (mode !== "dark" && mode !== "light")
  ) {
    return new Response("Not found. Gradients are for t3-code and ghostty; see /llms.txt.\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const file = adapters[target](theme, mode, { gradient: true });
  const type = file.mimeType === "application/octet-stream" ? "text/plain" : file.mimeType;
  return new Response(file.content, {
    headers: {
      "Content-Type": `${type}; charset=utf-8`,
      "Content-Disposition": `inline; filename="${file.filename}"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
