import { gradient, gradientCss } from "../gradient.ts";
import { names, tokens, type Adapter } from "./types.ts";

/**
 * T3 Code's minimal palette format: T3 derives every color not given from
 * canvas and accent. Only documented keys are used. See
 * github.com/pingdotgg/t3code/blob/main/docs/user/appearance.md.
 */
export const t3Code: Adapter = (theme, mode, options = {}) => {
  const t = tokens(theme, mode);
  const { slug, title } = names(theme, mode, options.gradient);
  const content = {
    name: title,
    appearance: mode,
    canvas: t.surface.base,
    accent: t.accent.base,
    colors: { terminalSelection: t.surface.selection, error: t.status.error },
    // T3 Code's documented hook for a custom conversation background.
    ...(options.gradient && {
      css: `[data-workspace-area="conversation"] { background: ${gradientCss(gradient(theme, mode))}; }`,
    }),
  };
  return {
    filename: `${slug}.json`,
    mimeType: "application/json",
    content: JSON.stringify(content, null, 2) + "\n",
    install: { then: "in T3 Code, open Settings → Appearance → Create theme and import it" },
  };
};
