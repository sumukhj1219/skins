import {
  ArrowCircleUpIcon,
  ArrowSquareOutIcon,
  ArrowUpIcon,
  ArticleIcon,
  CaretDownIcon,
  CaretRightIcon,
  ChartBarIcon,
  CheckCircleIcon,
  CircleDashedIcon,
  DotsThreeIcon,
  FileTextIcon,
  FolderIcon,
  FolderPlusIcon,
  FunnelSimpleIcon,
  GearSixIcon,
  GitBranchIcon,
  GitCommitIcon,
  GitDiffIcon,
  MagnifyingGlassIcon,
  MonitorIcon,
  NotePencilIcon,
  PaperclipIcon,
  SidebarSimpleIcon,
  SpinnerGapIcon,
  SquareHalfBottomIcon,
  WrenchIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { AgentIcon, type Agent } from "./agent-icon";
import { WindowFrame } from "./window-frame";

type Project = { name: string; initials: string; color: string };

const projects = {
  api: { name: "api-gateway", initials: "AG", color: "#e5484d" },
  skins: { name: "skins", initials: "SK", color: "#3e63dd" },
} satisfies Record<string, Project>;

type Thread = {
  project?: Project;
  title: string;
  branch?: string;
  agent: Agent;
  age?: string;
  done?: boolean;
};

const threads: Thread[] = [
  {
    project: projects.api,
    title: "Rate limit per API key",
    branch: "t3/rate-limit-keys",
    agent: "claude",
    age: "7m",
  },
  {
    project: projects.api,
    title: "Rotate session secrets",
    branch: "t3/rotate-session-secrets",
    agent: "codex",
    age: "29m",
  },
  {
    project: projects.skins,
    title: "Package themes as VSIX",
    branch: "t3/vsix-packaging",
    agent: "claude",
    age: "1h",
  },
  {
    project: projects.skins,
    title: "WCAG contrast checks",
    branch: "main",
    agent: "gemini",
    age: "2h",
  },
  { title: "Clean up Docker images", agent: "claude", done: true },
];

const subagents: { task: string; agent: Agent; time: string }[] = [
  { task: "Migration docs", agent: "gemini", time: "19s" },
  { task: "Session tests", agent: "muse", time: "21s" },
  { task: "Orders route", agent: "codex", time: "23s" },
  { task: "Auth middleware", agent: "claude", time: "25s" },
];

export function T3CodePreview() {
  return (
    <WindowFrame title="T3 Code">
      <div className="flex h-full text-[13px]">
        <Sidebar />

        {/* The conversation area: where T3 Code themes may paint a gradient. */}
        <section
          className="relative flex min-w-0 flex-1 flex-col"
          style={{ backgroundImage: "var(--p-gradient)" }}
        >
          <header className="flex h-11 shrink-0 items-center justify-between gap-3 px-3 md:px-4">
            <span className="flex min-w-0 items-center gap-2 whitespace-nowrap text-(--p-text-muted)">
              {/* Narrow windows hide the sidebar behind a toggle, as T3 Code does. */}
              <SidebarSimpleIcon size={15} className="shrink-0 md:hidden" />
              <ProjectBadge project={projects.api} />
              <span className="max-sm:hidden">{projects.api.name}</span>
              <span className="text-(--p-text-subtle) max-sm:hidden">/</span>
              <span className="truncate text-(--p-text-primary)">Migrate auth-core v2</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-(--p-text-muted)">
              <span className="rounded-md bg-(--p-surface-hover) p-1 text-(--p-text-primary)">
                <ArticleIcon size={14} />
              </span>
              <span className="p-1">
                <SquareHalfBottomIcon size={14} />
              </span>
              <span className="p-1">
                <SidebarSimpleIcon size={14} className="-scale-x-100" />
              </span>
            </span>
          </header>

          {/* Leave room for the floating git panel, as T3 Code does. */}
          <div className="flex min-h-0 flex-1 flex-col xl:pr-[244px]">
            <Conversation />
            <Composer />
          </div>
          <GitPanel />
        </section>
      </div>
    </WindowFrame>
  );
}

function Sidebar() {
  return (
    <aside className="hidden w-[210px] shrink-0 flex-col border-r border-(--p-surface-border) bg-(--p-surface-raised) md:flex">
      <div className="flex h-11 shrink-0 items-center gap-2.5 px-3">
        <SidebarSimpleIcon size={15} className="text-(--p-text-muted)" />
        <span>T3 Code</span>
      </div>
      <div className="flex items-center justify-between px-3 pb-2 text-(--p-text-muted)">
        <span className="flex items-center gap-2">
          <MagnifyingGlassIcon size={14} /> Search
        </span>
        <span className="flex items-center gap-2.5">
          <FunnelSimpleIcon size={14} />
          <FolderPlusIcon size={14} />
          <NotePencilIcon size={14} />
        </span>
      </div>

      <ul className="flex flex-col gap-0.5 px-1.5">
        {threads.map((thread) => (
          <li key={thread.title}>
            <ThreadItem thread={thread} />
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-0.5 px-1.5 pb-2 text-xs text-(--p-text-muted)">
        <GroupRow label="Working" count={1} />
        <ThreadItem
          selected
          thread={{
            project: projects.api,
            title: "Migrate auth-core v2",
            branch: "main",
            agent: "claude",
          }}
          status={
            <span className="flex items-center gap-1">
              <CircleDashedIcon size={12} /> Waiting 18s
            </span>
          }
        />
        <GroupRow label="Settled" count={43} />
      </div>

      <div className="flex h-10 shrink-0 items-center justify-between px-3 text-(--p-text-muted)">
        <span className="flex items-center gap-3">
          <GearSixIcon size={14} />
          <GitDiffIcon size={14} />
          <ChartBarIcon size={14} />
        </span>
        <ArrowCircleUpIcon size={18} />
      </div>
    </aside>
  );
}

function ThreadItem({
  thread,
  selected = false,
  status,
}: {
  thread: Thread;
  selected?: boolean;
  status?: ReactNode;
}) {
  return (
    <div className={cn("rounded-md px-2 py-1.5", selected && "bg-(--p-surface-hover)")}>
      <p className="flex items-center justify-between text-[11px] text-(--p-text-muted)">
        <span className="flex items-center gap-1.5">
          {thread.project ? (
            <>
              <ProjectBadge project={thread.project} /> {thread.project.name}
            </>
          ) : (
            <>
              <span className="size-3 rounded-[3px] border border-dashed border-(--p-text-subtle)" />
              No project
            </>
          )}
        </span>
        {status ??
          (thread.done ? (
            <span className="flex items-center gap-1 text-(--p-status-success)">
              <CheckCircleIcon size={12} /> Done
            </span>
          ) : (
            thread.age
          ))}
      </p>
      <p className="mt-0.5 flex items-center justify-between gap-2 text-(--p-text-primary)">
        <span className="truncate">{thread.title}</span>
        {!thread.branch && <AgentIcon agent={thread.agent} className="size-3" />}
      </p>
      {thread.branch && (
        <p className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-(--p-text-muted)">
          <span className="truncate">{thread.branch}</span>
          <AgentIcon agent={thread.agent} className="size-3" />
        </p>
      )}
    </div>
  );
}

function ProjectBadge({ project }: { project: Project }) {
  return (
    <span
      className="flex size-3 items-center justify-center rounded-[3px] text-[6px] text-white"
      style={{ backgroundColor: project.color }}
    >
      {project.initials}
    </span>
  );
}

function GroupRow({ label, count }: { label: string; count: number }) {
  return (
    <p className="flex items-center justify-between px-2 py-1.5">
      {label}
      <span className="flex items-center gap-2">
        {count} <CaretRightIcon size={10} />
      </span>
    </p>
  );
}

function Conversation() {
  return (
    <div className="mx-auto flex min-h-0 w-full max-w-[600px] flex-1 flex-col px-3 pt-3 md:px-4">
      <p className="ml-auto max-w-[85%] rounded-xl bg-(--p-surface-raised) px-3 py-2 sm:max-w-sm">
        Migrate api-gateway to auth-core v2 with 4 subagents
      </p>

      <p className="mt-8 flex items-center gap-1 border-b border-(--p-surface-border) pb-2 text-(--p-text-muted)">
        Worked for 20s <CaretRightIcon size={11} />
      </p>

      <div className="mt-2 flex items-center justify-between">
        <span className="flex items-center gap-3">
          <span className="flex items-center -space-x-1">
            {(["claude", "codex", "muse"] as const).map((agent) => (
              <span
                key={agent}
                className="flex size-5 items-center justify-center rounded-full bg-(--p-surface-hover) ring-2 ring-(--p-surface-base)"
              >
                <AgentIcon agent={agent} className="size-3" />
              </span>
            ))}
            <span className="flex size-5 items-center justify-center rounded-full bg-(--p-surface-hover) text-[9px] text-(--p-text-muted) ring-2 ring-(--p-surface-base)">
              +1
            </span>
          </span>
          <span className="flex flex-col text-xs leading-tight">
            4 subagents
            <span className="text-[10px] text-(--p-status-info)">4 working</span>
          </span>
        </span>
        <span className="flex items-center gap-1 text-xs text-(--p-text-muted)">
          25s <CaretDownIcon size={11} />
        </span>
      </div>

      <p className="mt-4">Okay, splitting the migration across Claude, Codex, Muse and Gemini.</p>

      <p className="mt-6 flex items-center gap-2 text-xs whitespace-nowrap">
        <SpinnerGapIcon size={13} className="shrink-0 text-(--p-text-muted)" />
        Waiting on 4 subagents
        <span className="min-w-0 flex-1 truncate text-(--p-text-subtle)">
          {subagents.map((s) => s.task).join(", ")}
        </span>
        <span className="shrink-0">Stop</span>
      </p>
    </div>
  );
}

function Composer() {
  return (
    <div className="mx-auto w-full max-w-[600px] shrink-0 px-3 pb-3 md:px-4 md:pb-4">
      <div className="rounded-xl border border-(--p-surface-border) bg-(--p-surface-raised) px-3.5 py-3">
        <p className="truncate text-(--p-text-muted)">
          Ask anything. @ files, $ skills, / commands
        </p>
        <div className="mt-7 flex items-center justify-between text-(--p-text-muted)">
          <PaperclipIcon size={15} />
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-(--p-text-primary)">
              <AgentIcon agent="claude" /> Opus 5.5{" "}
              <span className="text-(--p-text-muted)">High</span>
            </span>
            <span className="flex size-6 items-center justify-center rounded-full bg-(--p-surface-hover) text-(--p-text-primary)">
              <ArrowUpIcon size={12} />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

function GitPanel() {
  const rows: { icon: Icon; label: string; trailing?: ReactNode }[] = [
    { icon: ArrowSquareOutIcon, label: "Open in editor", trailing: <CaretDownIcon size={11} /> },
    { icon: WrenchIcon, label: "Setup Worktree", trailing: <CaretDownIcon size={11} /> },
  ];
  const git: { icon: Icon; label: string; trailing?: ReactNode }[] = [
    { icon: GitBranchIcon, label: "main", trailing: <CaretDownIcon size={11} /> },
    { icon: GitCommitIcon, label: "Commit", trailing: <CaretDownIcon size={11} /> },
    {
      icon: FileTextIcon,
      label: "Changes",
      trailing: <span className="text-[11px] text-(--p-text-muted)">+0 -0</span>,
    },
  ];
  return (
    <aside className="absolute top-12 right-3 hidden w-[230px] rounded-xl border border-(--p-surface-border) bg-(--p-surface-raised) py-1.5 text-xs shadow-xl xl:block">
      <PanelRow icon={MonitorIcon} label="api-gateway" trailing={<FolderIcon size={13} />} />
      {rows.map((row) => (
        <PanelRow key={row.label} {...row} muted />
      ))}
      <hr className="my-1.5 border-(--p-surface-border)" />
      {git.map((row) => (
        <PanelRow key={row.label} {...row} muted={row.label === "Commit"} />
      ))}
      <hr className="my-1.5 border-(--p-surface-border)" />
      <p className="flex items-center justify-between px-3 py-1 text-[11px] text-(--p-text-muted)">
        Lineage · 4 running <DotsThreeIcon size={14} />
      </p>
      {subagents.map((s) => (
        <p key={s.task} className="flex items-center justify-between px-3 py-1.5">
          <span className="flex items-center gap-2">
            <AgentIcon agent={s.agent} /> {s.task}
          </span>
          <span className="text-[11px] text-(--p-text-muted)">{s.time}</span>
        </p>
      ))}
    </aside>
  );
}

function PanelRow({
  icon: RowIcon,
  label,
  trailing,
  muted = false,
}: {
  icon: Icon;
  label: string;
  trailing?: ReactNode;
  muted?: boolean;
}) {
  return (
    <p
      className={cn(
        "flex items-center justify-between px-3 py-1.5",
        muted ? "text-(--p-text-muted)" : "text-(--p-text-primary)",
      )}
    >
      <span className="flex items-center gap-2">
        <RowIcon size={14} className="text-(--p-text-muted)" /> {label}
      </span>
      <span className="text-(--p-text-muted)">{trailing}</span>
    </p>
  );
}
