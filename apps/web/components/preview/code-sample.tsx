import { cn } from "@/lib/cn";

/**
 * Hand-tokenized code samples. Shiki will replace these once the VS Code theme
 * adapter exists, so previews use the exact downloaded theme JSON.
 */
export type TokenKind =
  | "keyword"
  | "storage"
  | "string"
  | "function"
  | "type"
  | "variable"
  | "property"
  | "number"
  | "comment"
  | "punctuation"
  | "bracket1"
  | "bracket2"
  | "bracket3";

export type Token = [TokenKind, string];
export type CodeLines = Token[][];

const kw = (x: string): Token => ["keyword", x];
const st = (x: string): Token => ["storage", x];
const str = (x: string): Token => ["string", x];
const fn = (x: string): Token => ["function", x];
const ty = (x: string): Token => ["type", x];
const v = (x: string): Token => ["variable", x];
const pr = (x: string): Token => ["property", x];
const num = (x: string): Token => ["number", x];
const cm = (x: string): Token => ["comment", x];
const p = (x: string): Token => ["punctuation", x];
const b1 = (x: string): Token => ["bracket1", x];
const b2 = (x: string): Token => ["bracket2", x];
const b3 = (x: string): Token => ["bracket3", x];

/** Express auth middleware, shown in the VS Code preview. */
export const authTs: CodeLines = [
  [kw("import"), p(" "), st("type"), p(" "), b1("{"), p(" "), ty("Request"), p(", "), ty("Response"), p(", "), ty("NextFunction"), p(" "), b1("}"), p(" "), kw("from"), p(" "), str("'express'")],
  [kw("import"), p(" "), b1("{"), p(" "), v("legacySession"), p(" "), b1("}"), p(" "), kw("from"), p(" "), str("'./session'")],
  [],
  [kw("export"), p(" "), st("async"), p(" "), st("function"), p(" "), fn("authenticate"), b1("("), v("req"), p(": "), ty("Request"), p(", "), v("res"), p(": "), ty("Response"), p(", "), v("next"), p(": "), ty("NextFunction"), b1(")"), p(" "), b1("{")],
  [p("  "), kw("await"), p(" "), fn("legacySession"), b2("("), v("req"), p(", "), v("res"), p(", "), b3("()"), p(" "), st("=>"), p(" "), b3("{}"), b2(")")],
  [p("  "), kw("if"), p(" "), b2("("), p("!"), v("req"), p("."), v("session"), p("?."), pr("userId"), b2(")"), p(" "), b2("{")],
  [p("    "), kw("return"), p(" "), v("res"), p("."), fn("status"), b3("("), num("401"), b3(")"), p("."), fn("json"), b3("("), b1("{"), p(" "), pr("error"), p(": "), str("'unauthenticated'"), p(" "), b1("}"), b3(")")],
  [p("  "), b2("}")],
  [p("  "), fn("next"), b2("()")],
  [b1("}")],
];

/** auth.ts with Cursor's pending edit shown inline (see cursorAuthMarks). */
export const cursorAuthTs: CodeLines = [
  authTs[0],
  authTs[1],
  [kw("import"), p(" "), b1("{"), p(" "), v("getSession"), p(" "), b1("}"), p(" "), kw("from"), p(" "), str("'@acme/auth-core/v2'")],
  [],
  authTs[3],
  authTs[4],
  [p("  "), st("const"), p(" "), v("session"), p(" = "), kw("await"), p(" "), fn("getSession"), b2("("), v("req"), b2(")")],
  authTs[5],
  [p("  "), kw("if"), p(" "), b2("("), p("!"), v("session"), p("?."), pr("userId"), b2(")"), p(" "), b2("{")],
  authTs[6],
  authTs[7],
  [p("  "), v("req"), p("."), pr("user"), p(" = "), v("session"), p("."), pr("user")],
  authTs[8],
  authTs[9],
];

export const cursorAuthMarks: Record<number, LineMark> = {
  2: "removed",
  3: "added",
  6: "removed",
  7: "added",
  8: "removed",
  9: "added",
  12: "added",
};

/** A Rust theme loader, shown in the Zed preview. */
export const themeRs: CodeLines = [
  [st("use"), p(" "), v("serde"), p("::"), ty("Deserialize"), p(";")],
  [st("use"), p(" "), v("std"), p("::{"), v("fs"), p(", "), v("path"), p("::"), ty("Path"), p("};")],
  [],
  [p("#["), fn("derive"), p("("), ty("Debug"), p(", "), ty("Deserialize"), p(")]")],
  [st("pub struct"), p(" "), ty("Theme"), p(" {")],
  [p("    "), st("pub"), p(" "), pr("name"), p(": "), ty("String"), p(",")],
  [p("    "), st("pub"), p(" "), pr("appearance"), p(": "), ty("Appearance"), p(",")],
  [p("    "), st("pub"), p(" "), pr("accent"), p(": "), ty("String"), p(",")],
  [p("}")],
  [],
  [st("impl"), p(" "), ty("Theme"), p(" {")],
  [p("    "), cm("/// Reads a theme file from disk.")],
  [p("    "), st("pub fn"), p(" "), fn("load"), p("("), v("path"), p(": &"), ty("Path"), p(") -> "), v("anyhow"), p("::"), ty("Result"), p("<"), ty("Self"), p("> {")],
  [p("        "), st("let"), p(" "), v("raw"), p(" = "), v("fs"), p("::"), fn("read_to_string"), p("("), v("path"), p(")?;")],
  [p("        "), st("let"), p(" "), v("theme"), p(": "), ty("Theme"), p(" = "), v("serde_json"), p("::"), fn("from_str"), p("(&"), v("raw"), p(")?;")],
  [p("        "), ty("Ok"), p("("), v("theme"), p(")")],
  [p("    }")],
  [],
  [p("    "), st("pub fn"), p(" "), fn("is_dark"), p("(&"), kw("self"), p(") -> "), ty("bool"), p(" {")],
  [p("        "), fn("matches!"), p("("), kw("self"), p("."), pr("appearance"), p(", "), ty("Appearance"), p("::"), ty("Dark"), p(")")],
  [p("    }")],
  [p("}")],
];

const tokenColor: Record<TokenKind, string> = {
  keyword: "text-(--p-syntax-keyword)",
  storage: "text-(--p-syntax-storage)",
  string: "text-(--p-syntax-string)",
  function: "text-(--p-syntax-function)",
  type: "text-(--p-syntax-type)",
  variable: "text-(--p-syntax-variable)",
  property: "text-(--p-syntax-property)",
  number: "text-(--p-syntax-number)",
  comment: "text-(--p-syntax-comment)",
  punctuation: "text-(--p-syntax-punctuation)",
  bracket1: "text-(--p-syntax-bracket1)",
  bracket2: "text-(--p-syntax-bracket2)",
  bracket3: "text-(--p-syntax-bracket3)",
};

export function CodeLine({ tokens }: { tokens: Token[] }) {
  if (tokens.length === 0) return <>{" "}</>;
  return (
    <>
      {tokens.map(([kind, text], i) => (
        <span key={i} className={tokenColor[kind]}>
          {text}
        </span>
      ))}
    </>
  );
}

/** A block of code with a line-number gutter. */
export type LineMark = "added" | "removed";
export type GutterMark = "added" | "modified";

const lineText = (tokens: Token[]) => tokens.map(([, text]) => text).join("");
const indentOf = (tokens: Token[]) => lineText(tokens).match(/^ */)![0].length;

/** Indent width per line; blank lines take the smaller of their neighbours. */
function indents(lines: CodeLines) {
  const raw = lines.map((l) => (l.length ? indentOf(l) : null));
  return raw.map((value, i) => {
    if (value !== null) return value;
    const prev = raw.slice(0, i).reverse().find((x) => x !== null) ?? 0;
    const next = raw.slice(i + 1).find((x) => x !== null) ?? 0;
    return Math.min(prev, next);
  });
}

/** A block of code with a line-number gutter. */
export function CodeView({
  lines,
  activeLine,
  marks,
  gutter,
  indentGuides,
  caret,
  className,
  numberClassName,
}: {
  lines: CodeLines;
  activeLine?: number;
  /** Inline diff highlighting, keyed by 1-based line number. */
  marks?: Record<number, LineMark>;
  /** Git change bars beside the line numbers, keyed by line number. */
  gutter?: Record<number, GutterMark>;
  /** Draws indent guides every N spaces. */
  indentGuides?: number;
  /** Text cursor position (1-based line, 0-based column). */
  caret?: { line: number; column: number };
  className?: string;
  /** Overrides the line-number column's width and spacing. */
  numberClassName?: string;
}) {
  const lineIndents = indentGuides ? indents(lines) : [];
  return (
    <pre className={cn("overflow-hidden font-mono text-xs leading-[19px]", className)}>
      {lines.map((tokens, i) => {
        const line = i + 1;
        const active = line === activeLine;
        const mark = marks?.[line];
        const change = gutter?.[line];
        const levels = indentGuides ? Math.floor(lineIndents[i] / indentGuides) : 0;
        return (
          <div
            key={i}
            className={cn(
              "flex",
              active && "bg-(--p-surface-hover)",
              mark === "added" && "bg-(--p-diff-addedBg)",
              mark === "removed" && "bg-(--p-diff-removedBg)",
            )}
          >
            {gutter && (
              <span
                className={cn(
                  "w-[3px] shrink-0",
                  change === "added" && "bg-(--p-status-success)",
                  change === "modified" && "bg-(--p-status-warning)",
                )}
              />
            )}
            <span
              className={cn(
                "w-11 shrink-0 pr-5 text-right select-none",
                active ? "text-(--p-text-primary)" : "text-(--p-text-subtle)",
                numberClassName,
              )}
            >
              {line}
            </span>
            <code className="relative whitespace-pre">
              {Array.from({ length: levels }, (_, level) => (
                <span
                  key={level}
                  aria-hidden
                  className="absolute inset-y-0 w-px bg-(--p-surface-border)"
                  style={{ left: `${level * indentGuides!}ch` }}
                />
              ))}
              {caret?.line === line && (
                <span
                  aria-hidden
                  className="absolute inset-y-0.5 w-0.5 bg-(--p-accent-base)"
                  style={{ left: `${caret.column}ch` }}
                />
              )}
              <CodeLine tokens={tokens} />
            </code>
          </div>
        );
      })}
    </pre>
  );
}
