# Installing a theme

Pick a theme on the site and use **Copy** or **Download**, or fetch the file directly:

```
https://skins.sumukh.art/t/<theme>/<tool>/<mode>
```

`<tool>` is `claude-code`, `codex-cli`, `t3-code` or `ghostty`, and `<mode>` is `dark` or `light`.

| Tool        | Save to                                         | Then                                              |
| ----------- | ----------------------------------------------- | ------------------------------------------------- |
| Claude Code | `~/.claude/themes/skins-<theme>-<mode>.json`    | Run `/theme` and pick it                          |
| Codex CLI   | `~/.codex/themes/skins-<theme>-<mode>.tmTheme`  | Run `/theme` and pick it                          |
| Ghostty     | `~/.config/ghostty/themes/skins-<theme>-<mode>` | Set `theme = skins-<theme>-<mode>` in your config |
| T3 Code     | (import in the app)                             | Settings → Appearance → Create theme → import     |

For example, Dracula for Claude Code:

```sh
mkdir -p ~/.claude/themes && curl -fsSL https://skins.sumukh.art/t/dracula/claude-code/dark -o ~/.claude/themes/skins-dracula-dark.json
```

Coding agents can read [`/llms.txt`](https://skins.sumukh.art/llms.txt), which lists every theme and the install steps for each tool.

Claude Code and Codex CLI draw on your terminal's background, so pair them with the Ghostty theme of the same name for the full look.

## Available themes

- **Brands:** Supabase, Vercel, Claude, GitHub, Cloudflare, Netlify, Railway, Fly.io, Docker, Stripe, Next.js, Tailwind CSS, Prisma, Firebase, Neon, PlanetScale, Upstash, MongoDB, Sentry, Clerk, Bun, Deno, Astro and Warp.
- **Classics:** Vesper, Noir, Dracula, Nord, Gruvbox, Tokyo Night, Catppuccin, Rosé Pine, Solarized and One Dark.
