import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CodeLine, migratedAuthTs, lineText } from "./code-sample";
import { Blank, Cursor, DiffRow, Row } from "./terminal-parts";
import { WindowFrame } from "./window-frame";

/**
 * The edit to auth.ts as [line number, sign, row of migratedAuthTs]. Removed
 * lines come before the lines that replace them, as Claude Code shows them.
 */
const authDiff: [number, " " | "+" | "-", number][] = [
  [1, " ", 0],
  [2, "-", 1],
  [2, "+", 2],
  [3, " ", 3],
  [4, " ", 4],
  [5, "-", 5],
  [6, "-", 7],
  [5, "+", 6],
  [6, "+", 8],
  [7, " ", 9],
  [8, " ", 10],
  [9, "+", 11],
  [10, " ", 12],
  [11, " ", 13],
];

/**
 * Claude Code CLI on a terminal character grid: every row is one line tall,
 * blank lines separate blocks, and older output scrolls off the top.
 */
export function ClaudeCodePreview() {
  return (
    <WindowFrame title="claude — ~/projects/api-gateway">
      <div className="flex h-full flex-col px-[1ch] pt-2 pb-1 font-mono text-[13px] leading-[19px]">
        {/* Scrollback: anchored to the bottom like a real terminal. */}
        <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden">
          <ToolCall name="Update" args="src/middleware/auth.ts" />
          <Result>
            Updated <Code>src/middleware/auth.ts</Code> with 4 additions and 3 removals
          </Result>
          <div className="pl-[2ch]">
            {authDiff.map(([line, sign, row], i) => (
              <DiffRow key={i} line={line} sign={sign}>
                {sign === "-" ? (
                  lineText(migratedAuthTs[row]) || " "
                ) : (
                  <CodeLine tokens={migratedAuthTs[row]} />
                )}
              </DiffRow>
            ))}
          </div>
          <Result muted>Allowed by auto mode</Result>
          <Blank />

          <ToolCall name="Bash" args="pnpm test src/middleware" />
          <Result>
            <span className="text-(--p-status-success)">✓</span> src/middleware/auth.test.ts (6
            tests) 41ms
          </Result>
          <Row indent={5}>
            Tests <span className="text-(--p-status-success)">6 passed</span> (6)
          </Row>
          <Result muted>Allowed by auto mode</Result>
          <Blank />

          <Row indent={1} className="text-(--p-text-muted)">
            Read 2 files, ran 1 shell command
          </Row>
          <Blank />

          <Bullet>
            Done. <Code>auth.ts</Code> now reads the session through <Code>getSession</Code>{" "}
            from auth-core v2, and I left <Code>RedisSessionStore</Code> alone, as you asked:
          </Bullet>
          <Row indent={2}>
            - Swapped <Code>legacySession</Code> for <Code>getSession</Code> and set{" "}
            <Code>req.user</Code>.
          </Row>
          <Row indent={2}>- orders.ts still reads the cookie session, so it needs the same change.</Row>
          <Row indent={2}>- All 6 middleware tests pass.</Row>
          <Blank />
          <Row indent={2}>
            Want me to update <Code>orders.ts</Code> the same way?
          </Row>
          <Blank />

          <Row className="text-(--p-text-muted)">
            <span className="text-(--p-accent-base)">✻</span> Worked for 1m 12s · done 8:47 PM
          </Row>
          <Blank />
          <Row className="flex gap-[1ch] text-(--p-text-muted)">
            <span>※</span>
            <span>
              recap: Migrating api-gateway to auth-core v2. auth.ts is done and tested;
              orders.ts is next.
            </span>
          </Row>
        </div>

        <Row className="text-right text-(--p-status-success)">
          ✔ Update installed · /restart to apply
        </Row>

        {/* Prompt */}
        <div className="shrink-0 border-y border-(--p-text-subtle)">
          <Row>
            ❯ <Cursor />
          </Row>
        </div>
        <Row indent={2}>
          <span className="text-(--p-status-warning)">⏵⏵ auto mode on</span>{" "}
          <span className="text-(--p-text-muted)">(shift+tab to cycle)</span>
        </Row>
      </div>
    </WindowFrame>
  );
}

/** "● Name(args)": a tool call, with a success dot. */
function ToolCall({ name, args }: { name: string; args: string }) {
  return (
    <Row>
      <span className="text-(--p-status-success)">●</span> {name}({args})
    </Row>
  );
}

/** "  ⎿  ...": a tool result, hanging under its call. */
function Result({ muted = false, children }: { muted?: boolean; children: ReactNode }) {
  return (
    <p className={cn("flex shrink-0 pl-[2ch]", muted && "text-(--p-text-muted)")}>
      <span className="w-[3ch] shrink-0 text-(--p-text-subtle)">⎿</span>
      <span>{children}</span>
    </p>
  );
}

/** "● ...": a message from Claude; wrapped lines hang under the text. */
function Bullet({ children }: { children: ReactNode }) {
  return (
    <p className="flex shrink-0">
      <span className="w-[2ch] shrink-0">●</span>
      <span>{children}</span>
    </p>
  );
}

function Code({ children }: { children: ReactNode }) {
  return <span className="text-(--p-status-info)">{children}</span>;
}
