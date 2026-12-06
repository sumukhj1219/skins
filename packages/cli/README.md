# skins-cli

Install [Skins](https://skins.sumukh.art) themes for T3 Code and Ghostty in one command, on macOS and Linux. On Windows, download the T3 Code theme from the site and import it in T3 Code.

```sh
npx skins-cli add dracula
```

It finds the tools on your machine, saves the theme file for each one, and switches Ghostty (and T3 Code, if its `t3` command is installed) to the theme.

## Commands

```sh
skins add <theme>      # install a theme for every tool found
skins remove <theme>   # delete its files and unset it in Ghostty
skins list             # list the themes
```

| Option                   | What it does                                                       |
| ------------------------ | ------------------------------------------------------------------ |
| `-m, --mode <mode>`      | `dark` (default), `light`, or `both` (Ghostty follows your system) |
| `--t3-code`, `--ghostty` | Only these tools, installed or not                                 |
| `--all`                  | Every tool, installed or not                                       |
| `--gradient`             | A gradient background (Ghostty needs 1.2 or later)                 |
| `--files-only`           | Only save theme files; don't change any settings                   |
| `--dry-run`              | Show what would change, and change nothing                         |

## What it changes

| Tool    | Files                                             | Settings                                                      |
| ------- | ------------------------------------------------- | ------------------------------------------------------------- |
| Ghostty | `~/.config/ghostty/themes/skins-<theme>-<mode>`   | Sets `theme =` in your config and keeps the old one as `.bak` |
| T3 Code | `~/.t3/userdata/themes/skins-<theme>-<mode>.json` | Runs `t3 theme set`, if `t3` is installed                     |

`XDG_CONFIG_HOME` is respected. Themes are downloaded from skins.sumukh.art; set `SKINS_URL` to use another copy of the site.
