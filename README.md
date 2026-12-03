# Skins

Color themes for **Claude Code**, **Codex CLI**, **T3 Code** and **Ghostty**, inspired by developer brands and classic editor themes.

Pick a theme, preview it in a realistic mock of each tool, then copy or download a file in that tool's own format. Every theme has a dark and a light variant, and every text color passes WCAG AA contrast.

## Install a theme

Pick a theme on the site and use **Copy** or **Download**, or fetch the file directly:

```
https://<site>/t/<theme>/<tool>/<mode>
```

`<tool>` is `claude-code`, `codex-cli`, `t3-code` or `ghostty`, and `<mode>` is `dark` or `light`.

| Tool | Save to | Then |
| --- | --- | --- |
| Claude Code | `~/.claude/themes/skins-<theme>-<mode>.json` | Run `/theme` and pick it |
| Codex CLI | `~/.codex/themes/skins-<theme>-<mode>.tmTheme` | Run `/theme` and pick it |
| Ghostty | `~/.config/ghostty/themes/skins-<theme>-<mode>` | Set `theme = skins-<theme>-<mode>` in your config |
| T3 Code | (import in the app) | Settings → Appearance → Create theme → import |

For example, Dracula for Claude Code:

```sh
mkdir -p ~/.claude/themes && curl -fsSL https://<site>/t/dracula/claude-code/dark -o ~/.claude/themes/skins-dracula-dark.json
```

Coding agents can read [`/llms.txt`](https://<site>/llms.txt), which lists every theme and the install steps for each tool.

Claude Code and Codex CLI draw on your terminal's background, so pair them with the Ghostty theme of the same name for the full look.

## Themes

- **Brands:** Supabase, Vercel, Claude, GitHub, Cloudflare, Netlify, Railway, Fly.io, Docker, Stripe, Next.js, Tailwind CSS, Prisma, Firebase, Neon, PlanetScale, Upstash, MongoDB, Sentry, Clerk, Bun, Deno, Astro and Warp.
- **Classics:** Vesper, Noir, Dracula, Nord, Gruvbox, Tokyo Night, Catppuccin, Rosé Pine, Solarized and One Dark.

## Development

Requires Node.js 26 and pnpm (the version is pinned in `package.json`; run `corepack enable` to use it).

```sh
pnpm install
pnpm dev          # the site at http://localhost:3000
pnpm check:themes # schema and WCAG AA contrast checks
pnpm test         # every theme converted for every tool, checked for well-formed output
pnpm lint
pnpm typecheck
pnpm build
```

### Layout

```
apps/web/            The site (Next.js)
packages/themes/
  themes/*.json      One file per theme: the source of truth
  src/schema.ts      The theme format
  src/adapters/      Converters to each tool's theme format
  scripts/derive.ts  Generates brand themes from a seed color and classics from their palettes
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a theme or a tool.

## Credits

The classic themes are adaptations of these MIT-licensed originals. Light variants follow each project's official light theme where one exists:

- [Dracula](https://draculatheme.com) by Zeno Rocha
- [Nord](https://www.nordtheme.com) by Sven Greb
- [Gruvbox](https://github.com/morhetz/gruvbox) by Pavel Pertsev
- [Tokyo Night](https://github.com/enkia/tokyo-night-vscode-theme) by enkia
- [Catppuccin](https://catppuccin.com) by the Catppuccin organization
- [Rosé Pine](https://rosepinetheme.com) by the Rosé Pine organization
- [Solarized](https://ethanschoonover.com/solarized/) by Ethan Schoonover
- [One Dark](https://github.com/atom/atom/tree/master/packages/one-dark-syntax) by GitHub (Atom)
- [Vesper](https://github.com/raunofreiberg/vesper) by Rauno Freiberg

Brand logos come from [Simple Icons](https://simpleicons.org) (CC0).

## Disclaimer

Brand themes are unofficial and are not affiliated with or endorsed by the companies they are inspired by. All product names, logos and brands are property of their respective owners.

## License

[MIT](LICENSE)
