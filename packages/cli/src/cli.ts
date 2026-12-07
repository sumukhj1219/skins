#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import { setTheme, themeValue, unsetTheme } from "./ghostty-config.ts";
import { isPng, isThemeFile, withImagePath } from "./theme-file.ts";
import {
  ghosttyConfigPath,
  hasGradient,
  isInstalled,
  slug,
  tools,
  which,
  type Mode,
  type Tool,
} from "./tools.ts";

const site = (process.env.SKINS_URL || "https://skins.sumukh.art").replace(/\/$/, "");

const help = `skins: install Skins themes for Claude Code, Codex CLI, T3 Code and Ghostty,
on macOS and Linux

Usage
  skins add <theme>      Install a theme for every tool found on this machine
  skins remove <theme>   Delete a theme's files and unset it in Ghostty
  skins list             List the themes

Options
  -m, --mode <mode>      dark (default), light, or both. With both, Ghostty
                         follows your system's light or dark setting
  --gradient             A gradient background, for T3 Code and Ghostty
                         (1.2 or later); other tools get the solid theme
  --claude-code, --codex-cli, --t3-code, --ghostty
                         Only these tools, installed or not
  --all                  Every tool, installed or not
  --files-only           Only save theme files; don't change any settings
  --dry-run              Show what would change, and change nothing
  -h, --help             Show this help
  -v, --version          Show the version

Examples
  skins add dracula
  skins add tokyo-night --mode both --ghostty
  skins add kanagawa --gradient

Browse and preview themes at ${site}`;

class CliError extends Error {}

type ThemeInfo = { id: string; name: string; category: "brand" | "classic" };
type Options = {
  modes: Mode[];
  only: Tool[];
  all: boolean;
  gradient: boolean;
  filesOnly: boolean;
  dryRun: boolean;
};

const tilde = (file: string) =>
  file.startsWith(homedir() + path.sep) ? "~" + file.slice(homedir().length) : file;
const done = (msg: string) => console.log(`  ✓ ${msg}`);
const next = (msg: string) => console.log(`  → ${msg}`);
const title = (theme: ThemeInfo, mode: Mode) =>
  `Skins ${theme.name} ${mode === "dark" ? "Dark" : "Light"}`;

async function get(url: string) {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new CliError(`Couldn't reach ${site}. Check your connection and try again.`);
  }
  if (!res.ok) throw new CliError(`${url} answered ${res.status} ${res.statusText}.`);
  return res;
}

async function fetchThemes(): Promise<ThemeInfo[]> {
  const res = await get(`${site}/themes.json`);
  return ((await res.json()) as { themes: ThemeInfo[] }).themes;
}

const isThemeId = (id: string) => /^[a-z0-9-]+$/.test(id);

async function findTheme(id: string) {
  if (!isThemeId(id)) throw new CliError(`"${id}" isn't a theme id. Run \`skins list\`.`);
  const themes = await fetchThemes();
  const theme = themes.find((t) => t.id === id);
  if (theme) return theme;
  const query = id.replace(/[^a-z0-9]/g, "");
  const close = themes
    .filter((t) => query.length > 1 && t.id.replace(/-/g, "").includes(query))
    .slice(0, 3);
  const hint = close.length ? ` Did you mean ${close.map((t) => t.id).join(", ")}?` : "";
  throw new CliError(`There's no theme called "${id}".${hint}\nRun \`skins list\` to see them.`);
}

/** The tools to act on: the ones named, or all, or the ones found here. */
function pickTools(opts: Options) {
  if (opts.only.length) return opts.only;
  if (opts.all) return tools;
  const found = tools.filter(isInstalled);
  if (!found.length) {
    throw new CliError(
      "Didn't find Claude Code, Codex CLI, T3 Code or Ghostty on this machine.\n" +
        "Name a tool to install for it anyway, e.g. `--ghostty`, or use `--all`.",
    );
  }
  return found;
}

function write(file: string, content: string | Uint8Array, opts: Options) {
  if (opts.dryRun) return;
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, content);
}

/** Rewrites Ghostty's config, keeping the old one as <config>.bak. */
function updateGhosttyConfig(change: (config: string) => string, opts: Options) {
  const file = ghosttyConfigPath();
  const exists = existsSync(file);
  const before = exists ? readFileSync(file, "utf8") : "";
  const after = change(before);
  if (after === before) return undefined;
  if (!opts.dryRun && exists) copyFileSync(file, file + ".bak");
  write(file, after, opts);
  return { file, backup: exists ? file + ".bak" : undefined };
}

async function add(id: string, opts: Options) {
  const theme = await findTheme(id);
  const targets = pickTools(opts);

  // Download everything first, so a network error leaves nothing half done.
  const files = await Promise.all(
    targets.flatMap((tool) =>
      opts.modes.map(async (mode) => {
        const gradient = opts.gradient && hasGradient(tool);
        const name = slug(theme.id, mode, gradient);
        const url = `${site}/t/${theme.id}/${tool.id}/${mode}${gradient ? "/gradient" : ""}`;
        const image =
          gradient && tool.id === "ghostty"
            ? {
                name: `${name}.png`,
                bytes: new Uint8Array(await (await get(`${url}.png`)).arrayBuffer()),
              }
            : undefined;
        return {
          tool,
          mode,
          name,
          path: path.join(tool.themesDir(), name + tool.ext),
          content: await (await get(url)).text(),
          image,
        };
      }),
    ),
  );

  const bad = files.find(
    (file) =>
      !isThemeFile(file.tool.id, file.content, file.image?.name) ||
      (file.image && !isPng(file.image.bytes)),
  );
  if (bad) {
    throw new CliError(
      `The ${bad.tool.name} file for ${theme.id} (${bad.mode}) doesn't look like a theme, so nothing was installed.\n` +
        `Try again later, or report it at https://github.com/sumukhj1219/skins/issues.`,
    );
  }

  const verb = opts.dryRun ? "Would save" : "Saved";
  console.log(`${opts.dryRun ? "Dry run: installing" : "Installing"} ${theme.name}\n`);

  for (const tool of targets) {
    console.log(tool.name);
    const hadThemesDir = existsSync(tool.themesDir());
    const own = files.filter((f) => f.tool === tool);
    for (const file of own) {
      const imagePath = file.image && path.join(tool.themesDir(), file.image.name);
      write(file.path, imagePath ? withImagePath(file.content, imagePath) : file.content, opts);
      done(`${verb} ${tilde(file.path)}`);
      if (file.image && imagePath) {
        write(imagePath, file.image.bytes, opts);
        done(`${verb} ${tilde(imagePath)}`);
      }
    }
    if (opts.gradient && !hasGradient(tool)) {
      next(`${tool.name} themes can't have a gradient, so this is the solid theme`);
    }
    const names = own.map((f) => f.name);

    if (tool.id === "claude-code") {
      next(
        `Run /theme in Claude Code and pick ${opts.modes.map((m) => `“${title(theme, m)}”`).join(" or ")}`,
      );
      if (!hadThemesDir)
        next("Restart Claude Code first if it's running, so it sees the new themes folder");
      next("Claude Code uses your terminal's background, so pair it with the Ghostty theme");
    } else if (tool.id === "codex-cli") {
      next(`Run /theme in Codex and pick ${names.join(" or ")}`);
      next("Codex uses your terminal's colors elsewhere, so pair it with the Ghostty theme");
    } else if (tool.id === "ghostty") {
      const named = (mode: Mode) => own.find((f) => f.mode === mode)?.name;
      const value = themeValue(named("light"), named("dark"));
      if (opts.filesOnly) {
        next(`Set theme = ${value} in your Ghostty config`);
      } else {
        const changed = updateGhosttyConfig((config) => setTheme(config, value), opts);
        const file = tilde(changed?.file ?? ghosttyConfigPath());
        if (changed) {
          done(`${opts.dryRun ? "Would set" : "Set"} theme = ${value} in ${file}`);
          if (changed.backup)
            done(
              `${opts.dryRun ? "Would back" : "Backed"} up the old config to ${tilde(changed.backup)}`,
            );
        } else {
          done(`${file} already uses ${value}`);
        }
        next("Reload Ghostty's config (ctrl+shift+, or cmd+shift+, on macOS)");
      }
    } else if (tool.id === "t3-code") {
      const t3 = which("t3");
      if (!opts.filesOnly && !opts.dryRun && t3 && names.length === 1) {
        const run = spawnSync(t3, ["theme", "set", names[0]], { encoding: "utf8" });
        if (run.status === 0) done(`Set ${names[0]} as T3 Code's theme`);
        else next(`Couldn't set it: run \`t3 theme set ${names[0]}\` to see why`);
      } else if (opts.dryRun && t3 && names.length === 1 && !opts.filesOnly) {
        done(`Would run t3 theme set ${names[0]}`);
      } else {
        next(`Run \`t3 theme set <name>\` with ${names.join(" or ")}`);
        next("Or in the app, open Settings → Appearance → Create theme and import the file");
      }
    }
    console.log();
  }
}

function remove(id: string, opts: Options) {
  if (!isThemeId(id)) throw new CliError(`"${id}" isn't a theme id. Run \`skins list\`.`);
  const targets = opts.only.length ? opts.only : tools;
  const verb = opts.dryRun ? "Would delete" : "Deleted";
  let found = 0;

  for (const tool of targets) {
    const variants = (["dark", "light"] as const).flatMap((mode) => [
      slug(id, mode) + tool.ext,
      slug(id, mode, true) + tool.ext,
      ...(tool.id === "ghostty" ? [slug(id, mode, true) + ".png"] : []),
    ]);
    for (const name of variants) {
      const file = path.join(tool.themesDir(), name);
      if (!existsSync(file)) continue;
      if (!opts.dryRun) rmSync(file);
      done(`${verb} ${tilde(file)}`);
      found++;
    }
    if (tool.id === "ghostty" && !opts.filesOnly) {
      const changed = updateGhosttyConfig((config) => unsetTheme(config, id), opts);
      if (changed) {
        done(
          `${opts.dryRun ? "Would remove" : "Removed"} the theme line from ${tilde(changed.file)}`,
        );
        next("Ghostty goes back to its default theme when you reload its config");
        found++;
      }
    }
  }
  if (!found) console.log(`No ${id} theme files were found.`);
  else if (!opts.dryRun) {
    console.log(
      "\nIf a tool was using it, pick another theme there (/theme in Claude Code and Codex).",
    );
  }
}

async function list() {
  const themes = await fetchThemes();
  const width = Math.max(...themes.map((t) => t.id.length)) + 2;
  for (const [category, heading] of [
    ["brand", "Brands"],
    ["classic", "Classics"],
  ] as const) {
    console.log(heading);
    for (const t of themes.filter((t) => t.category === category)) {
      console.log(`  ${t.id.padEnd(width)}${t.name}`);
    }
    console.log();
  }
  console.log(`Preview them at ${site}, then run \`skins add <theme>\`.`);
}

function version() {
  const pkg = new URL("../package.json", import.meta.url);
  return (JSON.parse(readFileSync(pkg, "utf8")) as { version: string }).version;
}

async function main(argv: string[]) {
  let parsed;
  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        mode: { type: "string", short: "m", default: "dark" },
        all: { type: "boolean", default: false },
        gradient: { type: "boolean", default: false },
        "files-only": { type: "boolean", default: false },
        "dry-run": { type: "boolean", default: false },
        help: { type: "boolean", short: "h", default: false },
        version: { type: "boolean", short: "v", default: false },
        ...Object.fromEntries(tools.map((t) => [t.id, { type: "boolean" as const }])),
      },
    });
  } catch (error) {
    throw new CliError(`${(error as Error).message}\nRun \`skins --help\` for usage.`);
  }
  const { values, positionals } = parsed;
  if (values.version) return console.log(version());
  const [command, theme, ...extra] = positionals;
  if (values.help || !command) return console.log(help);

  const mode = String(values.mode);
  if (mode !== "dark" && mode !== "light" && mode !== "both") {
    throw new CliError(`--mode is dark, light or both, not "${mode}".`);
  }
  const opts: Options = {
    modes: mode === "both" ? ["dark", "light"] : [mode],
    only: tools.filter((t) => (values as Record<string, unknown>)[t.id]),
    all: Boolean(values.all),
    gradient: Boolean(values.gradient),
    filesOnly: Boolean(values["files-only"]),
    dryRun: Boolean(values["dry-run"]),
  };

  if (extra.length)
    throw new CliError(`One theme at a time, please. Got: ${positionals.slice(1).join(", ")}.`);
  const needTheme = () => {
    if (!theme) throw new CliError(`Which theme? For example: skins ${command} dracula`);
    return theme.toLowerCase();
  };

  // macOS and Linux only: Ghostty has no Windows build, and on Windows the
  // site offers each other tool's file to download.
  if (process.platform === "win32" && command !== "list" && command !== "ls") {
    throw new CliError(
      `skins-cli runs on macOS and Linux. On Windows, open ${site}, pick\n` +
        "Claude Code, Codex CLI or T3 Code, and download the theme from there.",
    );
  }

  switch (command) {
    case "add":
    case "install":
      return add(needTheme(), opts);
    case "remove":
    case "rm":
      return remove(needTheme(), opts);
    case "list":
    case "ls":
      return list();
    default:
      throw new CliError(`Unknown command "${command}". Run \`skins --help\` for usage.`);
  }
}

main(process.argv.slice(2)).catch((error: unknown) => {
  if (error instanceof CliError) {
    console.error(error.message);
  } else {
    console.error(error);
  }
  process.exitCode = 1;
});
