# Installing a theme

Pick a theme on the site and use **Copy** or **Download**, or fetch the file directly. The CLI (`npx skins-cli`) runs on macOS and Linux; on Windows, download the T3 Code theme and import it in the app (Ghostty has no Windows build).

```
https://skins.sumukh.art/t/<theme>/<tool>/<mode>
```

`<tool>` is `t3-code` or `ghostty`, and `<mode>` is `dark` or `light`.

| Tool    | Save to                                         | Then                                              |
| ------- | ----------------------------------------------- | ------------------------------------------------- |
| Ghostty | `~/.config/ghostty/themes/skins-<theme>-<mode>` | Set `theme = skins-<theme>-<mode>` in your config |
| T3 Code | (import in the app)                             | Settings → Appearance → Create theme → import     |

For example, Dracula for Ghostty:

```sh
mkdir -p ~/.config/ghostty/themes && curl -fsSL https://skins.sumukh.art/t/dracula/ghostty/dark -o ~/.config/ghostty/themes/skins-dracula-dark
```

Then add `theme = skins-dracula-dark` to your Ghostty config, or let the CLI do all of it: `npx skins-cli add dracula`.

**Gradients:** every theme also comes with a gradient background (Ghostty needs 1.2 or later). Turn on **Gradient** on the site, run `npx skins-cli add <theme> --gradient`, or fetch `https://skins.sumukh.art/t/<theme>/<tool>/<mode>/gradient`. Ghostty's gradient theme needs its image beside it, from the same URL plus `.png`.

Coding agents can read [`/llms.txt`](https://skins.sumukh.art/llms.txt), which lists every theme and the install steps for each tool.

## Available themes

- **Brands:** Supabase, Vercel, Claude, GitHub, Cloudflare, Netlify, Railway, Stripe, Tailwind CSS, Prisma, Neon, PlanetScale, MongoDB, Bun, Astro and Warp.
- **Classics:** Vesper, Noir, Dracula, Nord, Gruvbox, Tokyo Night, Catppuccin, Rosé Pine, Solarized, One Dark, Kanagawa, Everforest, Ayu and Night Owl.
