import type { ReactNode } from "react";
import { Blank, Cursor, Row } from "./terminal-parts";
import { WindowFrame } from "./window-frame";

/**
 * Ghostty running a shell: a git and test session that uses most of the 16
 * ANSI colors. Ghostty's defaults: JetBrains Mono, and a title bar drawn in
 * the terminal background.
 */
export function GhosttyPreview() {
  return (
    <WindowFrame title="~/projects/api-gateway" seamless>
      <div className="flex h-full flex-col justify-end overflow-hidden px-[1ch] pt-1 pb-2 font-(family-name:--font-ghostty-mono) text-[13px] leading-[19px] whitespace-pre">
        <Command>git status -sb</Command>
        <Row>
          ## <C c="green">main</C>...<C c="red">origin/main</C> [ahead 2]
        </Row>
        <Row>
          {" "}<C c="red">M</C> src/middleware/auth.ts
        </Row>
        <Row>
          {" "}<C c="red">M</C> src/routes/orders.ts
        </Row>
        <Row>
          <C c="red">??</C> src/routes/orders.test.ts
        </Row>
        <Blank />

        <Command>ls src</Command>
        <Row>
          <C c="blue">db</C>  <C c="blue">lib</C>  <C c="blue">middleware</C>  <C c="blue">routes</C>  server.ts  <C c="green">seed.sh</C>  types.d.ts
        </Row>
        <Blank />

        <Command>git log --oneline --graph -5</Command>
        <Row>
          * <C c="yellow">9f3c2e1</C> <C c="yellow">(</C><C c="cyan">HEAD -&gt; </C><C c="green">main</C><C c="yellow">)</C> Migrate orders route to getSession
        </Row>
        <Row>
          * <C c="yellow">4b7a0d8</C> Migrate auth middleware to auth-core v2
        </Row>
        <Row>
          * <C c="yellow">e21c9f4</C> <C c="yellow">(</C><C c="red">origin/main</C><C c="yellow">)</C> Add rate limit per API key
        </Row>
        <Row>
          *   <C c="yellow">7d0b6a3</C> Merge pull request #42 from t3/rotate-session-secrets
        </Row>
        <Row>
          <C c="red">|</C><C c="green">\</C>
        </Row>
        <Row>
          <C c="red">|</C> * <C c="yellow">c58e1f0</C> Rotate session secrets
        </Row>
        <Blank />

        <Command>pnpm test</Command>
        <Row>
          {" "}<span className="bg-(--p-terminal-blue) text-(--p-surface-base)"> RUN </span>{" "}
          <C c="cyan">v3.2.4</C> <C c="gray">~/projects/api-gateway</C>
        </Row>
        <Blank />
        <Passed file="src/middleware/auth.test.ts" tests={6} ms={41} />
        <Passed file="src/routes/orders.test.ts" tests={4} ms={22} />
        <Passed file="src/lib/rate-limit.test.ts" tests={5} ms={18} />
        <Blank />
        <Row>
          <C c="gray"> Test Files  </C><C c="green">3 passed</C> <C c="gray">(3)</C>
        </Row>
        <Row>
          <C c="gray">      Tests  </C><C c="green">15 passed</C> <C c="gray">(15)</C>
        </Row>
        <Row>
          <C c="gray">   Duration  </C>612ms
        </Row>
        <Blank />

        <Prompt />
        <Row>
          <C c="green">❯</C> <Cursor />
        </Row>
      </div>
    </WindowFrame>
  );
}

const colors = {
  red: "text-(--p-terminal-red)",
  green: "text-(--p-terminal-green)",
  yellow: "text-(--p-terminal-yellow)",
  blue: "text-(--p-terminal-blue)",
  magenta: "text-(--p-terminal-magenta)",
  cyan: "text-(--p-terminal-cyan)",
  gray: "text-(--p-terminal-brightBlack)",
};

/** Text in one of the terminal's ANSI colors. */
function C({ c, children }: { c: keyof typeof colors; children: ReactNode }) {
  return <span className={colors[c]}>{children}</span>;
}

/** A two-line prompt in the style of Starship: directory and branch, then ❯. */
function Prompt() {
  return (
    <Row>
      <C c="cyan">api-gateway</C> on <C c="magenta">main</C> <C c="red">[!?⇡]</C>
    </Row>
  );
}

function Command({ children }: { children: ReactNode }) {
  return (
    <>
      <Prompt />
      <Row>
        <C c="green">❯</C> {children}
      </Row>
    </>
  );
}

/** A passing test file in Vitest's output. */
function Passed({ file, tests, ms }: { file: string; tests: number; ms: number }) {
  return (
    <Row>
      {" "}<C c="green">✓</C> {file} <C c="gray">({tests} tests)</C> <C c="yellow">{ms}ms</C>
    </Row>
  );
}
