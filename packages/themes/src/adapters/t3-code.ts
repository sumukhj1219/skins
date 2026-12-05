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
    // The whole area beside the sidebar; the header and conversation, and the
    // inset's full-size inner layer, let it show. T3 Code's own grain stays on
    // top (it hides the banding a slow fade shows); each layer gets its own
    // size, as T3 sets one for the grain.
    ...(options.gradient && {
      css: [
        `[data-slot="sidebar-inset"] {`,
        `  background-color: ${t.surface.base};`,
        `  background-image: var(--surface-grain, none), ${gradientCss(gradient(theme, mode))};`,
        `  background-size: var(--surface-grain-size, auto), 100% 100%;`,
        `  background-repeat: repeat, no-repeat;`,
        `}`,
        `[data-slot="sidebar-inset"] > .bg-background, [data-chat-header], [data-workspace-area="conversation"] { background: transparent !important; }`,
      ].join("\n"),
    }),
  };
  return {
    filename: `${slug}.json`,
    mimeType: "application/json",
    content: JSON.stringify(content, null, 2) + "\n",
    install: { then: "in T3 Code, open Settings → Appearance → Create theme and import it" },
  };
};
