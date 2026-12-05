import { themes } from "@skins/themes";

// The theme list the `skins` CLI reads. Static: prerendered at build time.
export function GET() {
  return Response.json(
    { themes: themes.map(({ id, name, category }) => ({ id, name, category })) },
    { headers: { "X-Robots-Tag": "noindex" } },
  );
}
