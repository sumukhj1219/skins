import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CodeLine, lineText, ordersTs, type Token } from "./code-sample";
import { Blank, Cursor, DiffRow, Row } from "./terminal-parts";
import { WindowFrame } from "./window-frame";

/**
 * Codex CLI on a terminal character grid. Codex draws its interface in the
 * terminal's 16 ANSI colors (the theme's terminal group); its .tmTheme colors
 * the code in diffs.
 */
export function CodexCliPreview() {
  const diff: [number, " " | "+" | "-", Token[]][] = [
    [10, " ", ordersTs.context[0]],
    [11, "-", ordersTs.removed[0]],
    [12, "-", ordersTs.removed[1]],
    [11, "+", ordersTs.added[0]],
    [12, "+", ordersTs.added[1]],
    [13, "+", ordersTs.added[2]],
    [14, " ", ordersTs.after[0]],
  ];

  return (
    <WindowFrame title="codex — ~/projects/api-gateway">
      <div className="flex h-full flex-col px-[1ch] pt-2 pb-1 font-mono text-[13px] leading-[19px]">
        {/* Scrollback: anchored to the bottom like a real terminal. */}
        <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden">
          <Box
            width={56}
            lines={[
              [[">_ ", "text-(--p-text-muted)"], ["OpenAI Codex", ""], [" (v0.x)", "text-(--p-text-muted)"]],
              [],
              [["model:     ", "text-(--p-text-muted)"], ["gpt-5-codex medium   ", ""], ["/model", "text-(--p-terminal-cyan)"], [" to change", "text-(--p-text-muted)"]],
              [["directory: ", "text-(--p-text-muted)"], ["~/projects/api-gateway", ""]],
            ]}
          />
          <Blank />

          <Prompt>Migrate orders.ts to getSession, the same way as auth.ts</Prompt>
          <Blank />

          <Item done title="Explored">
            <Tree>
              <Cyan>Read</Cyan> auth.ts, orders.ts
            </Tree>
            <Tree last>
              <Cyan>Search</Cyan> legacySession in src
            </Tree>
          </Item>
          <Blank />

          <Item done title="Edited">
            {" "}src/routes/orders.ts (<span className="text-(--p-terminal-green)">+3</span>{" "}
            <span className="text-(--p-terminal-red)">-2</span>)
          </Item>
          <div className="pl-[2ch]">
            {diff.map(([line, sign, tokens], i) => (
              <DiffRow key={i} line={line} sign={sign}>
                {sign === "-" ? lineText(tokens) : <CodeLine tokens={tokens} />}
              </DiffRow>
            ))}
          </div>
          <Blank />

          <Item done title="Ran">
            {" "}pnpm test src/routes
            <Tree last>
              <span className="text-(--p-terminal-green)">✓</span> src/routes/orders.test.ts (4
              tests) 22ms
            </Tree>
          </Item>
          <Blank />

          <Item>
            orders.ts now reads the session through getSession and returns 401 when there&apos;s
            no user, matching auth.ts. All 4 route tests pass.
          </Item>
          <Blank />

          <Row className="text-(--p-text-subtle)">─ Worked for 48s {"─".repeat(60)}</Row>
          <Blank />
        </div>

        {/* Composer */}
        <div className="shrink-0 bg-(--p-surface-raised) py-[19px]">
          <Row>
            <span className="text-(--p-terminal-cyan)">›</span> <Cursor />
            <span className="text-(--p-text-subtle)">Ask Codex to do anything</span>
          </Row>
        </div>
        <Row indent={2} className="flex justify-between pr-[1ch] text-(--p-text-subtle)">
          <span>⏎ send ⌃J newline ⌃T transcript ⌃C quit</span>
          <span>94% context left</span>
        </Row>
      </div>
    </WindowFrame>
  );
}

type Segment = [text: string, className: string];

/** A rounded box drawn with box-drawing characters, padded to `width`. */
function Box({ width, lines }: { width: number; lines: Segment[][] }) {
  const border = "text-(--p-text-subtle)";
  return (
    <div className="shrink-0 whitespace-pre">
      <Row className={border}>╭{"─".repeat(width)}╮</Row>
      {lines.map((segments, i) => {
        const length = segments.reduce((n, [text]) => n + text.length, 0);
        return (
          <Row key={i}>
            <span className={border}>│</span>{" "}
            {segments.map(([text, className], j) => (
              <span key={j} className={className}>
                {text}
              </span>
            ))}
            {" ".repeat(Math.max(width - 2 - length, 0))}{" "}
            <span className={border}>│</span>
          </Row>
        );
      })}
      <Row className={border}>╰{"─".repeat(width)}╯</Row>
    </div>
  );
}

/** The user's message: "› text" on a tinted full-width row. */
function Prompt({ children }: { children: ReactNode }) {
  return (
    <div className="shrink-0 bg-(--p-surface-raised) py-[19px]">
      <Row>
        <span className="text-(--p-terminal-cyan)">›</span> {children}
      </Row>
    </div>
  );
}

/** "• text": a message or a finished step; wrapped lines hang under the text. */
function Item({
  done = false,
  title,
  children,
}: {
  done?: boolean;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex shrink-0">
      <span
        className={cn(
          "w-[2ch] shrink-0",
          done ? "text-(--p-terminal-green)" : "text-(--p-text-subtle)",
        )}
      >
        •
      </span>
      <div>
        {title && <span>{title}</span>}
        {children}
      </div>
    </div>
  );
}

/** "└ text": a detail line under a step. */
function Tree({ last = false, children }: { last?: boolean; children: ReactNode }) {
  return (
    <p className="flex">
      <span className="w-[4ch] shrink-0 pl-[1ch] text-(--p-text-subtle)">{last ? "└" : "├"}</span>
      <span>{children}</span>
    </p>
  );
}

function Cyan({ children }: { children: ReactNode }) {
  return <span className="text-(--p-terminal-cyan)">{children}</span>;
}
