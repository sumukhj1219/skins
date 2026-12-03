import { names, tokens, type Adapter } from "./types.ts";

/**
 * T3 Code's minimal palette format: T3 derives every color not given from
 * canvas and accent. Only documented keys are used. See
 * github.com/pingdotgg/t3code/blob/main/docs/user/appearance.md.
 */
export const t3Code: Adapter = (theme, mode) => {
  const t = tokens(theme, mode);
  const { slug, title } = names(theme, mode);
  const content = {
    name: title,
    appearance: mode,
    canvas: t.surface.base,
    accent: t.accent.base,
    colors: { terminalSelection: t.surface.selection, error: t.status.error },
  };
  return {
    filename: `${slug}.json`,
    mimeType: "application/json",
    content: JSON.stringify(content, null, 2) + "\n",
    install: { then: "in T3 Code, open Settings → Appearance → Create theme and import it" },
  };
};
