import {
  ArrowUpIcon,
  BookOpenIcon,
  BrainIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  ClockCounterClockwiseIcon,
  DotsThreeIcon,
  FilesIcon,
  GearIcon,
  GitBranchIcon,
  ImageIcon,
  InfinityIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  SidebarSimpleIcon,
  SquaresFourIcon,
  WarningIcon,
  XCircleIcon,
  XIcon,
} from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/cn";
import { CommandCenter, FileChip, InlineCode, ToolStep } from "./chat-parts";
import {
  CodeLine,
  CodeView,
  cursorAuthMarks,
  cursorAuthTs,
  type LineMark,
  type Token,
} from "./code-sample";
import { FileIcon } from "./file-icon";
import { WindowFrame } from "./window-frame";

type TreeItem = { name: string; depth: number; folder?: "open" | "closed"; active?: boolean };

const tree: TreeItem[] = [
  { name: "api-gateway", depth: 0, folder: "open" },
  { name: "node_modules", depth: 1, folder: "closed" },
  { name: "src", depth: 1, folder: "open" },
  { name: "middleware", depth: 2, folder: "open" },
  { name: "auth.ts", depth: 3, active: true },
  { name: "rate-limit.ts", depth: 3 },
  { name: "routes", depth: 2, folder: "closed" },
  { name: "orders.ts", depth: 2 },
  { name: "session.ts", depth: 2 },
  { name: "server.ts", depth: 2 },
  { name: "AGENTS.md", depth: 1 },
  { name: "package.json", depth: 1 },
  { name: "tsconfig.json", depth: 1 },
];

/** The hunk shown in the Agent panel's edit card. */
const editHunk: [LineMark, Token[]][] = [
  ["removed", cursorAuthTs[5]],
  ["added", cursorAuthTs[6]],
  ["removed", cursorAuthTs[7]],
  ["added", cursorAuthTs[8]],
];

/** Cursor: explorer, editor with an inline AI edit, Agent panel, status bar. */
export function CursorPreview() {
  return (
    <WindowFrame
      titleBar={
        <>
          <CommandCenter label="api-gateway" />
          <div className="ml-auto flex items-center gap-3 text-(--p-text-subtle)">
            <SidebarSimpleIcon size={14} />
            <SidebarSimpleIcon size={14} className="-scale-x-100" />
            <GearIcon size={14} />
          </div>
        </>
      }
    >
      <div className="flex h-full flex-col text-[13px]">
        <div className="flex min-h-0 flex-1">
          <Explorer />

          <div className="relative flex min-w-0 flex-1 flex-col">
            <div className="flex h-[30px] shrink-0 bg-(--p-surface-sunken)">
              <Tab name="auth.ts" selected />
              <Tab name="session.ts" />
              <Tab name="AGENTS.md" />
            </div>
            <p className="shrink-0 px-4 py-1 text-xs text-(--p-text-muted)">
              src › middleware › auth.ts › authenticate
            </p>
            <div className="relative">
              <CodeView lines={cursorAuthTs} marks={cursorAuthMarks} activeLine={9} />
              {/* Per-hunk accept / reject */}
              <div className="absolute top-[133px] right-4 flex gap-1 text-[11px]">
                <span className="rounded-sm bg-(--p-surface-hover) px-1.5 py-0.5 text-(--p-text-muted)">
                  Undo ⌘N
                </span>
                <span className="rounded-sm bg-(--p-accent-base) px-1.5 py-0.5 text-(--p-accent-onAccent)">
                  Keep ⌘Y
                </span>
              </div>
            </div>

            {/* File review bar */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-md border border-(--p-surface-border) bg-(--p-surface-raised) px-3 py-1.5 text-xs whitespace-nowrap text-(--p-text-muted) shadow-lg">
              <span className="flex items-center gap-1">
                <CaretLeftIcon size={12} /> 1 of 2 <CaretRightIcon size={12} />
              </span>
              <span>Undo all ⇧⌘⌫</span>
              <span className="rounded-sm bg-(--p-accent-base) px-1.5 py-0.5 text-(--p-accent-onAccent)">
                Keep all ⌘⏎
              </span>
            </div>
          </div>

          <AgentPanel />
        </div>

        <footer className="flex h-[22px] shrink-0 items-center justify-between border-t border-(--p-surface-border) bg-(--p-surface-sunken) px-2.5 text-xs text-(--p-text-muted)">
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <GitBranchIcon size={13} /> auth-migration*
            </span>
            <span className="flex items-center gap-1">
              <XCircleIcon size={13} /> 0 <WarningIcon size={13} /> 0
            </span>
          </span>
          <span className="flex items-center gap-3">
            <span className="hidden xl:inline">Ln 9, Col 3</span>
            <span className="hidden xl:inline">Spaces: 2</span>
            <span>TypeScript</span>
            <span>Cursor Tab</span>
          </span>
        </footer>
      </div>
    </WindowFrame>
  );
}

function Explorer() {
  const views = [FilesIcon, MagnifyingGlassIcon, GitBranchIcon, SquaresFourIcon];
  return (
    <aside className="hidden w-56 shrink-0 flex-col border-r border-(--p-surface-border) bg-(--p-surface-sunken) md:flex">
      <div className="flex h-[30px] shrink-0 items-center gap-3.5 px-3 text-(--p-text-subtle)">
        {views.map((ViewIcon, i) => (
          <ViewIcon key={i} size={16} className={cn(i === 0 && "text-(--p-text-primary)")} />
        ))}
      </div>
      <ul className="pt-1">
        {tree.map((item) => (
          <li
            key={item.name}
            className={cn(
              "flex h-[22px] items-center gap-1.5 pr-2",
              item.active
                ? "bg-(--p-surface-selection) text-(--p-text-primary)"
                : "text-(--p-text-muted)",
            )}
            style={{ paddingLeft: 8 + item.depth * 12 }}
          >
            {item.folder === "open" && <CaretDownIcon size={12} className="shrink-0" />}
            {item.folder === "closed" && <CaretRightIcon size={12} className="shrink-0" />}
            {!item.folder && <FileIcon name={item.name} className="ml-[18px]" />}
            <span className="truncate">{item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function Tab({ name, selected = false }: { name: string; selected?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 pr-3 pl-3.5",
        selected ? "bg-(--p-surface-base) text-(--p-text-primary)" : "text-(--p-text-muted)",
      )}
    >
      <FileIcon name={name} />
      <span className="whitespace-nowrap">{name}</span>
      <XIcon size={13} className={cn("ml-1", !selected && "invisible")} />
    </div>
  );
}

function AgentPanel() {
  return (
    <aside className="hidden w-[340px] shrink-0 flex-col border-l border-(--p-surface-border) bg-(--p-surface-sunken) lg:flex">
      <div className="flex h-[30px] shrink-0 items-center justify-between px-3 text-(--p-text-muted)">
        <span className="truncate text-(--p-text-primary)">Migrate auth-core v2</span>
        <span className="flex items-center gap-2.5 text-(--p-text-subtle)">
          <PlusIcon size={14} />
          <ClockCounterClockwiseIcon size={14} />
          <DotsThreeIcon size={14} />
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-3 pt-2 leading-relaxed">
        <p className="rounded-md border border-(--p-surface-border) bg-(--p-surface-raised) px-3 py-2">
          Finish the auth-core v2 migration in api-gateway. Read{" "}
          <InlineCode>session.ts</InlineCode> and <InlineCode>AGENTS.md</InlineCode> first.
        </p>

        <ul className="flex flex-col gap-1 text-xs text-(--p-text-muted)">
          <ToolStep icon={BrainIcon}>Thought for 4s</ToolStep>
          <ToolStep icon={BookOpenIcon}>
            Read <FileChip name="session.ts" />
          </ToolStep>
          <ToolStep icon={BookOpenIcon}>
            Read <FileChip name="AGENTS.md" />
          </ToolStep>
          <ToolStep icon={MagnifyingGlassIcon}>
            Grepped <InlineCode>legacySession</InlineCode> · 8 results
          </ToolStep>
        </ul>

        <p>
          I&apos;ll switch <InlineCode>authenticate</InlineCode> to{" "}
          <InlineCode>getSession</InlineCode> from auth-core v2 and leave{" "}
          <InlineCode>RedisSessionStore</InlineCode> untouched.
        </p>

        {/* Edit card */}
        <div className="overflow-hidden rounded-md border border-(--p-surface-border)">
          <p className="flex items-center gap-1.5 border-b border-(--p-surface-border) bg-(--p-surface-raised) px-2.5 py-1.5 text-xs">
            <FileIcon name="auth.ts" />
            auth.ts
            <span className="text-(--p-diff-addedText)">+4</span>
            <span className="text-(--p-diff-removedText)">-3</span>
          </p>
          <pre className="font-mono text-[11px] leading-[18px]">
            {editHunk.map(([mark, tokens], i) => (
              <div
                key={i}
                className={cn(
                  "px-2.5 whitespace-pre",
                  mark === "added" ? "bg-(--p-diff-addedBg)" : "bg-(--p-diff-removedBg)",
                )}
              >
                <CodeLine tokens={tokens} />
              </div>
            ))}
          </pre>
        </div>
      </div>

      {/* Composer */}
      <div className="m-2.5 rounded-md border border-(--p-surface-border) bg-(--p-surface-raised) px-2.5 py-2 text-xs">
        <p className="text-[13px] text-(--p-text-subtle)">Plan, @ for context, / for commands</p>
        <div className="mt-4 flex items-center justify-between text-(--p-text-muted)">
          <span className="flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-(--p-surface-hover) px-2 py-0.5">
              <InfinityIcon size={12} /> Agent <CaretDownIcon size={10} />
            </span>
            <span className="flex items-center gap-1">
              Auto <CaretDownIcon size={10} />
            </span>
          </span>
          <span className="flex items-center gap-2.5">
            <ImageIcon size={14} className="text-(--p-text-subtle)" />
            <span className="flex size-5 items-center justify-center rounded-full bg-(--p-text-primary) text-(--p-surface-base)">
              <ArrowUpIcon size={12} />
            </span>
          </span>
        </div>
      </div>
    </aside>
  );
}
