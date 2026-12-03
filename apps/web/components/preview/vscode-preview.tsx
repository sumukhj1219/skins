import {
  ArrowUpIcon,
  BookOpenIcon,
  FilesIcon,
  GearIcon,
  GitBranchIcon,
  MagnifyingGlassIcon,
  MicrophoneIcon,
  PlayCircleIcon,
  PlusIcon,
  SquaresFourIcon,
  UserCircleIcon,
  XIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { siGithubcopilot } from "simple-icons";
import { cn } from "@/lib/cn";
import { CodeView, authTs } from "./code-sample";
import { CommandCenter, FileChip, InlineCode, ToolStep } from "./chat-parts";
import { FileIcon } from "./file-icon";
import { WindowFrame } from "./window-frame";

const activityTop: Icon[] = [
  FilesIcon,
  MagnifyingGlassIcon,
  GitBranchIcon,
  PlayCircleIcon,
  SquaresFourIcon,
];

const tabs = ["auth.ts", "client.py", "token.cpp", "TokenClient.cs"];

/** VS Code: activity bar, editor tabs, code, Copilot chat and status bar. */
export function VSCodePreview() {
  return (
    <WindowFrame titleBar={<CommandCenter label="auth-migration" />}>
      <div className="flex h-full flex-col text-[13px]">
        <div className="flex min-h-0 flex-1">
          <ActivityBar />

          <div className="flex min-w-0 flex-1 flex-col">
            <EditorTabs active="auth.ts" />
            <CodeView lines={authTs} className="pt-2" />
          </div>

          <ChatPanel />
        </div>

        <footer className="flex h-[22px] shrink-0 items-center justify-between border-t border-(--p-surface-border) bg-(--p-surface-sunken) px-2.5 text-xs text-(--p-text-muted)">
          <span className="flex items-center gap-1">
            <GitBranchIcon size={13} /> auth-migration
          </span>
          <CopilotIcon />
        </footer>
      </div>
    </WindowFrame>
  );
}

function ActivityBar() {
  return (
    <nav className="flex w-8 shrink-0 flex-col items-center justify-between border-r border-(--p-surface-border) bg-(--p-surface-sunken) py-2 text-(--p-text-subtle)">
      <div className="flex flex-col items-center gap-3.5">
        {activityTop.map((ActivityIcon, i) => (
          <ActivityIcon
            key={i}
            size={17}
            className={cn(i === 0 && "text-(--p-text-primary)")}
          />
        ))}
      </div>
      <div className="flex flex-col items-center gap-3.5">
        <UserCircleIcon size={17} />
        <GearIcon size={17} />
      </div>
    </nav>
  );
}

function EditorTabs({ active }: { active: string }) {
  return (
    <div className="flex h-[30px] shrink-0 bg-(--p-surface-sunken)">
      {tabs.map((name) => {
        const selected = name === active;
        return (
          <div
            key={name}
            className={cn(
              "flex items-center gap-1.5 pr-3 pl-3.5",
              selected
                ? "bg-(--p-surface-base) text-(--p-text-primary)"
                : "text-(--p-text-muted)",
            )}
          >
            <FileIcon name={name} />
            <span className="whitespace-nowrap">{name}</span>
            <XIcon size={13} className={cn("ml-1", !selected && "invisible")} />
          </div>
        );
      })}
    </div>
  );
}

function ChatPanel() {
  return (
    <aside className="hidden w-[326px] shrink-0 flex-col border-l border-(--p-surface-border) bg-(--p-surface-base) lg:flex">
      <p className="px-3.5 py-2">Migrate api-gateway</p>

      <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden px-3.5 pb-2 leading-relaxed">
        <p className="ml-auto max-w-[260px] rounded-md bg-(--p-surface-raised) px-3 py-2">
          Finish the auth-core v2 migration in api-gateway. Read{" "}
          <InlineCode>session.ts</InlineCode> and <InlineCode>AGENTS.md</InlineCode>{" "}
          first, and ask me before you touch <InlineCode>RedisSessionStore</InlineCode>.
        </p>

        <ul className="flex flex-col gap-1 text-xs text-(--p-text-muted)">
          <ToolStep icon={BookOpenIcon}>
            Read <FileChip name="session.ts" />
          </ToolStep>
          <ToolStep icon={BookOpenIcon}>
            Read <FileChip name="AGENTS.md" />
          </ToolStep>
          <ToolStep icon={MagnifyingGlassIcon}>
            Searched for text <InlineCode>legacySession</InlineCode>, 8 results
          </ToolStep>
          <ToolStep icon={BookOpenIcon}>
            Read <FileChip name="auth.ts" />
          </ToolStep>
          <ToolStep icon={BookOpenIcon}>
            Read <FileChip name="orders.ts" />
          </ToolStep>
        </ul>

        <p>
          <InlineCode>auth.ts</InlineCode> and <InlineCode>orders.ts</InlineCode> still
          read the cookie session, and production runs on{" "}
          <InlineCode>RedisSessionStore</InlineCode>.
        </p>
      </div>

      <div className="m-2.5 mt-1 rounded-md border border-(--p-surface-border) bg-(--p-surface-raised) px-2.5 py-2 text-xs">
        <p className="text-[13px] text-(--p-text-subtle)">Chat with Copilot</p>
        <div className="mt-4 flex items-center justify-between text-(--p-text-muted)">
          <span className="flex items-center gap-3">
            <PlusIcon size={14} />
            <span className="flex items-center gap-1.5">
              <CopilotIcon /> Copilot Fusion
            </span>
          </span>
          <span className="flex items-center gap-3 text-(--p-text-subtle)">
            <MicrophoneIcon size={14} />
            <ArrowUpIcon size={14} />
          </span>
        </div>
      </div>
    </aside>
  );
}

function CopilotIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-3.5 fill-current">
      <path d={siGithubcopilot.path} />
    </svg>
  );
}
