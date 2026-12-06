import { gradient, gradientPng } from "../gradient.ts";
import { names, tokens, type Adapter } from "./types.ts";

const ansi = [
  "black",
  "red",
  "green",
  "yellow",
  "blue",
  "magenta",
  "cyan",
  "white",
  "brightBlack",
  "brightRed",
  "brightGreen",
  "brightYellow",
  "brightBlue",
  "brightMagenta",
  "brightCyan",
  "brightWhite",
] as const;

/** Where a gradient theme expects its image: beside it in the themes folder. */
const ghosttyImagePath = (image: string) => `~/.config/ghostty/themes/${image}`;

/**
 * Ghostty theme file: plain `key = value` config lines, saved under
 * ~/.config/ghostty/themes/. See ghostty.org/docs/features/theme.
 */
export const ghostty: Adapter = (theme, mode, options = {}) => {
  const t = tokens(theme, mode);
  const { slug } = names(theme, mode, options.gradient);
  const image = `${slug}.png`;
  const lines = [
    `# ${theme.name} (${mode}) by Skins. Unofficial, inspired by ${theme.inspiredBy}.`,
    ...ansi.map((name, i) => `palette = ${i}=${t.terminal[name]}`),
    `background = ${t.surface.base}`,
    `foreground = ${t.text.primary}`,
    `cursor-color = ${t.text.primary}`,
    `cursor-text = ${t.surface.base}`,
    `selection-background = ${t.surface.selection}`,
    `selection-foreground = ${t.text.primary}`,
    // Ghostty 1.2+. A relative path is read from the config's folder, not the
    // theme's, so point at the themes folder; Ghostty expands ~. The CLI
    // swaps in the exact path it saved the image to.
    ...(options.gradient
      ? [`background-image = ${ghosttyImagePath(image)}`, "background-image-fit = stretch"]
      : []),
  ];
  return {
    filename: slug,
    // No extension, and a generic type so browsers don't append .txt.
    mimeType: "application/octet-stream",
    content: lines.join("\n") + "\n",
    install: {
      path: `~/.config/ghostty/themes/${slug}`,
      then: options.gradient
        ? `set theme = ${slug} in your Ghostty config (Ghostty 1.2 or later)`
        : `set theme = ${slug} in your Ghostty config`,
    },
    ...(options.gradient && {
      image: {
        filename: image,
        mimeType: "image/png",
        bytes: () => gradientPng(gradient(theme, mode)),
      },
    }),
  };
};
