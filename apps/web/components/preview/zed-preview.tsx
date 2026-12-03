import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsOutSimpleIcon,
  BookOpenIcon,
  BracketsCurlyIcon,
  CursorTextIcon,
  FileIcon as GenericFileIcon,
  FolderNotchOpenIcon,
  FolderSimpleIcon,
  GearSixIcon,
  GitBranchIcon,
  GitDiffIcon,
  LightningIcon,
  ListIcon,
  LockSimpleIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  SlidersHorizontalIcon,
  SparkleIcon,
  SquareSplitHorizontalIcon,
  TerminalWindowIcon,
  TreeStructureIcon,
  UsersIcon,
  WarningIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { siRust } from "simple-icons";
import { cn } from "@/lib/cn";
import { CodeView, themeRs, type GutterMark } from "./code-sample";
import { WindowFrame } from "./window-frame";

type GitStatus = "modified" | "added" | "ignored";

type TreeItem = {
  name: string;
  depth: number;
  folder?: "open" | "closed";
  git?: GitStatus;
  active?: boolean;
};

const tree: TreeItem[] = [
  { name: "skins", depth: 0, folder: "open" },
  { name: "crates", depth: 1, folder: "open", git: "modified" },
  { name: "cli", depth: 2, folder: "closed" },
  { name: "theme", depth: 2, folder: "open", git: "modified" },
  { name: "src", depth: 3, folder: "open", git: "modified" },
  { name: "lib.rs", depth: 4 },
  { name: "theme.rs", depth: 4, git: "modified", active: true },
  { name: "tokens.rs", depth: 4, git: "added" },
  { name: "Cargo.toml", depth: 3 },
  { name: "themes", depth: 1, folder: "open", git: "added" },
  { name: "supabase.json", depth: 2, git: "added" },
  { name: "vercel.json", depth: 2, git: "added" },
  { name: "target", depth: 1, folder: "closed", git: "ignored" },
  { name: ".gitignore", depth: 1 },
  { name: "Cargo.lock", depth: 1 },
  { name: "Cargo.toml", depth: 1 },
  { name: "README.md", depth: 1 },
];

const gitColor: Record<GitStatus, string> = {
  modified: "text-(--p-status-warning)",
  added: "text-(--p-status-success)",
  ignored: "text-(--p-text-subtle)",
};

const gutter: Record<number, GutterMark> = {
  6: "modified",
  7: "modified",
  8: "modified",
  12: "added",
  19: "added",
  20: "added",
  21: "added",
};

const fileIcons: Record<string, Icon> = {
  toml: GearSixIcon,
  json: BracketsCurlyIcon,
  md: BookOpenIcon,
  lock: LockSimpleIcon,
  gitignore: GitDiffIcon,
};

/** Zed: project panel, tab bar, breadcrumbs, editor and status bar. */
export function ZedPreview() {
  return (
    <WindowFrame
      titleBar={
        <div
          className="ml-5 flex items-center gap-2.5 text-xs text-(--p-text-muted)"
          style={{ fontFamily: "var(--font-zed-sans), sans-serif" }}
        >
          <span className="text-(--p-text-primary)">skins</span>
          <span className="flex items-center gap-1">
            <GitBranchIcon size={12} /> main
          </span>
        </div>
      }
    >
      <div
        className="flex h-full flex-col text-[13px]"
        style={{ fontFamily: "var(--font-zed-sans), sans-serif" }}
      >
        <div className="flex min-h-0 flex-1">
          <ProjectPanel />

          <div className="flex min-w-0 flex-1 flex-col">
            <TabBar />
            <div className="flex h-8 shrink-0 items-center justify-between px-3 text-(--p-text-muted)">
              <span className="font-(family-name:--font-zed-mono) text-xs">
                crates/theme/src/theme.rs
              </span>
              <span className="flex items-center gap-3 text-(--p-text-subtle)">
                <MagnifyingGlassIcon size={14} />
                <CursorTextIcon size={14} />
                <SlidersHorizontalIcon size={14} />
              </span>
            </div>
            <div className="relative min-h-0 flex-1">
              <CodeView
                lines={themeRs}
                gutter={gutter}
                indentGuides={4}
                activeLine={15}
                caret={{ line: 15, column: 8 }}
                className="pt-1 font-(family-name:--font-zed-mono) text-[13px] leading-[22px]"
                numberClassName="w-[72px] pr-7"
              />
              <Scrollbar />
            </div>
          </div>
        </div>

        <StatusBar />
      </div>
    </WindowFrame>
  );
}

function ProjectPanel() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-(--p-surface-border) bg-(--p-surface-sunken) py-1 md:flex">
      <ul>
        {tree.map((item, i) => (
          <li
            key={`${item.name}-${i}`}
            className={cn(
              "relative flex h-[26px] items-center gap-2 pr-2",
              item.active && "bg-(--p-surface-selection)",
              item.git ? gitColor[item.git] : "text-(--p-text-primary)",
            )}
            style={{ paddingLeft: 10 + item.depth * 16 }}
          >
            {/* Indent guides */}
            {Array.from({ length: item.depth }, (_, level) => (
              <span
                key={level}
                aria-hidden
                className="absolute inset-y-0 w-px bg-(--p-surface-border)"
                style={{ left: 16 + level * 16 }}
              />
            ))}
            <TreeIcon item={item} />
            <span className="truncate">{item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function TreeIcon({ item }: { item: TreeItem }) {
  const className = "shrink-0 text-(--p-text-muted)";
  if (item.folder === "open") return <FolderNotchOpenIcon size={14} className={className} />;
  if (item.folder === "closed") return <FolderSimpleIcon size={14} className={className} />;
  if (item.name.endsWith(".rs")) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-(--p-text-muted)">
        <path d={siRust.path} />
      </svg>
    );
  }
  const ext = item.name.split(".").pop() ?? "";
  const ItemIcon = fileIcons[ext] ?? GenericFileIcon;
  return <ItemIcon size={14} className={className} />;
}

function TabBar() {
  const tabs = ["Cargo.toml", "theme.rs", "tokens.rs"];
  return (
    <div className="flex h-9 shrink-0 items-stretch border-b border-(--p-surface-border) bg-(--p-surface-sunken) text-(--p-text-muted)">
      <span className="flex items-center gap-2.5 px-3 text-(--p-text-subtle)">
        <ArrowLeftIcon size={13} />
        <ArrowRightIcon size={13} />
      </span>
      {tabs.map((tab) => (
        <span
          key={tab}
          className={cn(
            "-mb-px flex items-center border-x border-transparent px-4",
            tab === "theme.rs" &&
              "border-(--p-surface-border) bg-(--p-surface-base) text-(--p-text-primary)",
          )}
        >
          {tab}
        </span>
      ))}
      <span className="ml-auto flex items-center gap-3 px-3 text-(--p-text-subtle)">
        <PlusIcon size={14} />
        <SquareSplitHorizontalIcon size={14} />
        <ArrowsOutSimpleIcon size={14} />
      </span>
    </div>
  );
}

/** Zed's scrollbar shows git changes and the cursor as markers. */
function Scrollbar() {
  const markers = [
    { top: "6%", height: "4%", color: "bg-(--p-status-warning)" },
    { top: "14%", height: "1.5%", color: "bg-(--p-status-success)" },
    { top: "24%", height: "4%", color: "bg-(--p-status-success)" },
    { top: "19%", height: "0.6%", color: "bg-(--p-text-muted)" },
  ];
  return (
    <div className="absolute inset-y-0 right-0 w-3 border-l border-(--p-surface-border)">
      <div className="absolute inset-x-0 top-0 h-[38%] bg-(--p-surface-hover)" />
      {markers.map((m) => (
        <span
          key={m.top}
          className={cn("absolute right-0.5 left-0.5", m.color)}
          style={{ top: m.top, height: m.height }}
        />
      ))}
    </div>
  );
}

function StatusBar() {
  return (
    <footer className="flex h-7 shrink-0 items-center justify-between border-t border-(--p-surface-border) bg-(--p-surface-sunken) px-3 text-xs text-(--p-text-muted)">
      <div className="flex items-center gap-3">
        <TreeStructureIcon size={14} className="text-(--p-accent-base)" />
        <MagnifyingGlassIcon size={14} />
        <LightningIcon size={14} />
        <span className="flex items-center gap-1">
          <WarningIcon size={13} className="text-(--p-status-warning)" /> 1
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span>15:9</span>
        <span>Rust</span>
        <TerminalWindowIcon size={14} />
        <SparkleIcon size={14} />
        <ListIcon size={14} />
        <UsersIcon size={14} />
      </div>
    </footer>
  );
}
