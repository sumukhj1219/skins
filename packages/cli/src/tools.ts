import { existsSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

export type Mode = "dark" | "light";
export type ToolId = "claude-code" | "codex-cli" | "ghostty" | "t3-code";

export type Tool = {
  id: ToolId;
  name: string;
  /** The command that runs the tool, used to detect it on PATH. */
  bin: string;
  /** The tool's config folder; if it exists, the tool counts as installed. */
  home: () => string;
  /** Where theme files go. */
  themesDir: () => string;
  ext: string;
};

const env = (name: string) => process.env[name] || undefined;
const claudeHome = () => env("CLAUDE_CONFIG_DIR") ?? path.join(homedir(), ".claude");
const codexHome = () => env("CODEX_HOME") ?? path.join(homedir(), ".codex");
const ghosttyHome = () =>
  path.join(env("XDG_CONFIG_HOME") ?? path.join(homedir(), ".config"), "ghostty");
const t3Home = () => path.join(homedir(), ".t3");

export const tools: Tool[] = [
  {
    id: "claude-code",
    name: "Claude Code",
    bin: "claude",
    home: claudeHome,
    themesDir: () => path.join(claudeHome(), "themes"),
    ext: ".json",
  },
  {
    id: "codex-cli",
    name: "Codex CLI",
    bin: "codex",
    home: codexHome,
    themesDir: () => path.join(codexHome(), "themes"),
    ext: ".tmTheme",
  },
  {
    id: "ghostty",
    name: "Ghostty",
    bin: "ghostty",
    home: ghosttyHome,
    themesDir: () => path.join(ghosttyHome(), "themes"),
    ext: "",
  },
  {
    id: "t3-code",
    name: "T3 Code",
    bin: "t3",
    home: t3Home,
    themesDir: () => path.join(t3Home(), "userdata", "themes"),
    ext: ".json",
  },
];

/**
 * The file name every tool uses: skins-<theme>-<mode>, with -gradient for the
 * gradient variant, plus the tool's extension.
 */
export const slug = (theme: string, mode: Mode, gradient = false) =>
  `skins-${theme}-${mode}${gradient ? "-gradient" : ""}`;

/** The tools whose themes have a gradient variant. */
export const hasGradient = (tool: Tool) => tool.id === "t3-code" || tool.id === "ghostty";

/** Finds a command on PATH, or returns undefined. */
export function which(bin: string): string | undefined {
  const exts = process.platform === "win32" ? ["", ".exe", ".cmd"] : [""];
  for (const dir of (process.env.PATH ?? "").split(path.delimiter)) {
    for (const ext of exts) {
      const file = path.join(dir, bin + ext);
      if (dir && existsSync(file)) return file;
    }
  }
}

export const isInstalled = (tool: Tool) => existsSync(tool.home()) || which(tool.bin) !== undefined;

/**
 * Ghostty's config file. It reads `config.ghostty` (1.2+) and `config` from
 * its XDG folder, and on macOS also from Application Support. Returns the
 * first that exists, or `config` in the XDG folder, which every version reads.
 */
export function ghosttyConfigPath() {
  const dirs = [ghosttyHome()];
  if (process.platform === "darwin") {
    dirs.push(path.join(homedir(), "Library", "Application Support", "com.mitchellh.ghostty"));
  }
  for (const dir of dirs) {
    for (const name of ["config.ghostty", "config"]) {
      if (existsSync(path.join(dir, name))) return path.join(dir, name);
    }
  }
  return path.join(dirs[0], "config");
}
