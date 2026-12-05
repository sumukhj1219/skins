import type { ToolId } from "./tools.ts";

const hex = "#[0-9a-fA-F]{6}";
const ghosttyLine = new RegExp(
  `^(#.*|palette = \\d{1,2}=${hex}|(background|foreground|cursor-color|cursor-text|selection-background|selection-foreground) = ${hex})$`,
);

function isJsonObject(content: string) {
  try {
    const value: unknown = JSON.parse(content);
    return typeof value === "object" && value !== null && !Array.isArray(value);
  } catch {
    return false;
  }
}

/**
 * Whether a downloaded file is a theme for the tool and nothing else. Theme
 * files land where tools load their settings, so a broken download, or a
 * tampered server, must not slip in anything more: a Ghostty file, for one,
 * could otherwise set `command =` and run a program. Ghostty files may only
 * hold the color keys Skins writes; `pnpm --filter skins-cli test` checks
 * every theme the adapters make still passes.
 */
export function isThemeFile(tool: ToolId, content: string, image?: string): boolean {
  if (content.length > 256 * 1024) return false;
  switch (tool) {
    case "ghostty": {
      // A gradient theme may also point at its own image, and nothing else.
      const imageLines = image
        ? [`background-image = ${image}`, "background-image-fit = stretch"]
        : [];
      return content
        .split("\n")
        .every((line) => line === "" || ghosttyLine.test(line) || imageLines.includes(line));
    }
    case "codex-cli":
      return (
        content.startsWith("<?xml") &&
        content.trimEnd().endsWith("</plist>") &&
        !content.includes("<!ENTITY")
      );
    case "claude-code":
    case "t3-code":
      return isJsonObject(content);
  }
}

const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

/** Whether downloaded bytes are a PNG of a sensible size (Ghostty's gradient). */
export const isPng = (bytes: Uint8Array) =>
  bytes.length < 1024 * 1024 && pngSignature.every((b, i) => bytes[i] === b);
