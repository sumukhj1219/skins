import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CodeLine, cursorAuthTs } from "./code-sample";
import { DiffRow } from "./terminal-parts";
import { WindowFrame } from "./window-frame";

/** The edit to auth.ts, as [line number, sign, row of cursorAuthTs]. */
const authDiff: [number, " " | "+" | "-", number][] = [
  [4, " ", 4],
  [5, "-", 5],
  [5, "+", 6],
  [6, "-", 7],
  [6, "+", 8],
  [7, " ", 9],
  [8, " ", 10],
  [9, "+", 11],
  [10, " ", 12],
  [11, " ", 13],
];

/**
 * Claude Code CLI: tool calls with results, a diff, collapsed reads, the
 * reply, the prompt and the mode footer.
 */
export function ClaudeCodePreview() {
  return (
    <WindowFrame title="claude — ~/projects/api-gateway">
      <div className="flex h-full flex-col px-3 pt-3 pb-2 font-mono text-[13px] leading-[19px]">
        <div className="min-h-0 flex-1 overflow-hidden">
          <ToolCall name="Update" args="src/middleware/auth.ts" />
          <Result>
            Updated <Path>src/middleware/auth.ts</Path>{" "}
            <span className="text-(--p-diff-addedText)">+4</span>{" "}
            <span className="text-(--p-diff-removedText)">-3</span>
          </Result>
          <div className="pl-6">
            {authDiff.map(([line, sign, row], i) => (
              <DiffRow key={i} line={line} sign={sign}>
                <CodeLine tokens={cursorAuthTs[row]} />
              </DiffRow>
            ))}
            <p className="pl-1 text-(--p-text-muted)">… +12 lines</p>
          </div>
          <Result muted>Allowed by auto mode</Result>

          <ToolCall name="Bash" args="pnpm test src/middleware" className="mt-4" />
          <Result>
            <span className="text-(--p-status-success)">✓</span> src/middleware/auth.test.ts
            (6 tests) 41ms
            <br />
            Tests <span className="text-(--p-status-success)">6 passed</span> (6)
          </Result>
          <Result muted>Allowed by auto mode</Result>

          <p className="mt-4 pl-3 text-(--p-text-muted)">Read 2 files, ran 1 shell command</p>

          <Message className="mt-4">
            <Path>auth.ts</Path> now reads the session through{" "}
            <Path>getSession</Path> from auth-core v2. I left{" "}
            <Path>RedisSessionStore</Path> alone, as you asked.
          </Message>
          <ul className="mt-4 pl-3">
            <li>
              - auth.ts: swapped <Path>legacySession</Path> for <Path>getSession</Path>{" "}
              and set <Path>req.user</Path>.
            </li>
            <li>
              - orders.ts: still reads the cookie session, so it needs the same change.
            </li>
            <li>- Tests: 6 of 6 pass.</li>
          </ul>
          <p className="mt-4 pl-3">
            Want me to update <Path>orders.ts</Path> the same way?
          </p>

          <p className="mt-4 text-(--p-text-muted)">
            <span className="text-(--p-accent-base)">✻</span> Worked for 1m 12s · done 8:47 PM
          </p>
        </div>

        <p className="shrink-0 text-right text-(--p-status-success)">
          ✔ Update installed · /restart to apply
        </p>

        {/* Prompt */}
        <div className="mt-1 shrink-0 border-y border-(--p-text-subtle) py-1">
          ❯ <span className="inline-block h-[15px] w-2 translate-y-0.5 bg-(--p-text-primary)" />
        </div>
        <p className="mt-1 shrink-0 pl-3">
          <span className="text-(--p-status-warning)">⏵⏵ auto mode on</span>{" "}
          <span className="text-(--p-text-subtle)">(shift+tab to cycle)</span>
        </p>
      </div>
    </WindowFrame>
  );
}

/** "● Name(args)": a tool call, with a success dot. */
function ToolCall({ name, args, className }: { name: string; args: string; className?: string }) {
  return (
    <p className={className}>
      <span className="text-(--p-status-success)">●</span> {name}({args})
    </p>
  );
}

/** "⎿ ...": a tool result, indented under its call. */
function Result({ muted = false, children }: { muted?: boolean; children: ReactNode }) {
  return (
    <p className={cn("flex gap-2 pl-3", muted && "text-(--p-text-muted)")}>
      <span className="text-(--p-text-subtle)">⎿</span>
      <span>{children}</span>
    </p>
  );
}

/** "● ...": a message from Claude. */
function Message({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p className={cn("flex gap-2", className)}>
      <span>●</span>
      <span>{children}</span>
    </p>
  );
}

function Path({ children }: { children: ReactNode }) {
  return <span className="text-(--p-status-info)">{children}</span>;
}
