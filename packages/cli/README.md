# skins-cli

Install [Skins](https://skins.sumukh.art) themes for Claude Code, Codex CLI, T3 Code and Ghostty in one command, on macOS and Linux. On Windows, download the Claude Code, Codex CLI or T3 Code theme from the site.

```sh
npx skins-cli add dracula
```

It finds the tools on your machine, saves the theme file for each one, and switches Ghostty (and T3 Code, if its `t3` command is installed) to the theme. Claude Code and Codex then need one `/theme` to pick it, and the CLI tells you exactly what to pick.

## Commands

```sh
skins add <theme>      # install a theme for every tool found
skins remove <theme>   # delete its files and unset it in Ghostty
skins list             # list the themes
```

| Option                                                   | What it does                                                         |
| -------------------------------------------------------- | -------------------------------------------------------------------- |
| `-m, --mode <mode>`                                      | `dark` (default), `light`, or `both` (Ghostty follows your system)   |
| `--claude-code`, `--codex-cli`, `--t3-code`, `--ghostty` | Only these tools, installed or not                                   |
| `--all`                                                  | Every tool, installed or not                                         |
| `--gradient`                                             | A gradient background for T3 Code and Ghostty 1.2+; others get solid |
| `--files-only`                                           | Only save theme files; don't change any settings                     |
| `--dry-run`                                              | Show what would change, and change nothing                           |

## What it changes

| Tool        | Files                                             | Settings                                                      |
| ----------- | ------------------------------------------------- | ------------------------------------------------------------- |
| Claude Code | `~/.claude/themes/skins-<theme>-<mode>.json`      | None; run `/theme`                                            |
| Codex CLI   | `~/.codex/themes/skins-<theme>-<mode>.tmTheme`    | None; run `/theme`                                            |
| Ghostty     | `~/.config/ghostty/themes/skins-<theme>-<mode>`   | Sets `theme =` in your config and keeps the old one as `.bak` |
| T3 Code     | `~/.t3/userdata/themes/skins-<theme>-<mode>.json` | Runs `t3 theme set`, if `t3` is installed                     |

`CLAUDE_CONFIG_DIR`, `CODEX_HOME` and `XDG_CONFIG_HOME` are respected. Themes are downloaded from skins.sumukh.art; set `SKINS_URL` to use another copy of the site.
