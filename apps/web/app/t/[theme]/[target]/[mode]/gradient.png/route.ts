import { themes } from "@skins/themes";
import { adapters } from "@skins/themes/adapters";

// Ghostty's gradient background image, saved beside its gradient theme file.
export function generateStaticParams() {
  return themes.flatMap((theme) =>
    (["dark", "light"] as const).map((mode) => ({ theme: theme.id, target: "ghostty", mode })),
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/t/[theme]/[target]/[mode]/gradient.png">,
) {
  const { theme: id, target, mode } = await params;
  const theme = themes.find((t) => t.id === id);
  const image =
    theme && target === "ghostty" && (mode === "dark" || mode === "light")
      ? adapters.ghostty(theme, mode, { gradient: true }).image
      : undefined;
  if (!image) {
    return new Response("Not found. Only Ghostty has a gradient image.\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  return new Response(image.bytes(), {
    headers: {
      "Content-Type": image.mimeType,
      "Content-Disposition": `inline; filename="${image.filename}"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
