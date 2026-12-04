type TokenKind =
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
const p = (x: string): Token => ["punctuation", x];
const b1 = (x: string): Token => ["bracket1", x];
const b2 = (x: string): Token => ["bracket2", x];
const b3 = (x: string): Token => ["bracket3", x];

const authTs: CodeLines = [
  [
    kw("import"),
    p(" "),
    st("type"),
    p(" "),
    b1("{"),
    p(" "),
    ty("Request"),
    p(", "),
    ty("Response"),
    p(", "),
    ty("NextFunction"),
    p(" "),
    b1("}"),
    p(" "),
    kw("from"),
    p(" "),
    str("'express'"),
  ],
  [
    kw("import"),
    p(" "),
    b1("{"),
    p(" "),
    v("legacySession"),
    p(" "),
    b1("}"),
    p(" "),
    kw("from"),
    p(" "),
    str("'./session'"),
  ],
  [],
  [
    kw("export"),
    p(" "),
    st("async"),
    p(" "),
    st("function"),
    p(" "),
    fn("authenticate"),
    b1("("),
    v("req"),
    p(": "),
    ty("Request"),
    p(", "),
    v("res"),
    p(": "),
    ty("Response"),
    p(", "),
    v("next"),
    p(": "),
    ty("NextFunction"),
    b1(")"),
    p(" "),
    b1("{"),
  ],
  [
    p("  "),
    kw("await"),
    p(" "),
    fn("legacySession"),
    b2("("),
    v("req"),
    p(", "),
    v("res"),
    p(", "),
    b3("()"),
    p(" "),
    st("=>"),
    p(" "),
    b3("{}"),
    b2(")"),
  ],
  [
    p("  "),
    kw("if"),
    p(" "),
    b2("("),
    p("!"),
    v("req"),
    p("."),
    v("session"),
    p("?."),
    pr("userId"),
    b2(")"),
    p(" "),
    b2("{"),
  ],
  [
    p("    "),
    kw("return"),
    p(" "),
    v("res"),
    p("."),
    fn("status"),
    b3("("),
    num("401"),
    b3(")"),
    p("."),
    fn("json"),
    b3("("),
    b1("{"),
    p(" "),
    pr("error"),
    p(": "),
    str("'unauthenticated'"),
    p(" "),
    b1("}"),
    b3(")"),
  ],
  [p("  "), b2("}")],
  [p("  "), fn("next"), b2("()")],
  [b1("}")],
];

export const migratedAuthTs: CodeLines = [
  authTs[0],
  authTs[1],
  [
    kw("import"),
    p(" "),
    b1("{"),
    p(" "),
    v("getSession"),
    p(" "),
    b1("}"),
    p(" "),
    kw("from"),
    p(" "),
    str("'@acme/auth-core/v2'"),
  ],
  [],
  authTs[3],
  authTs[4],
  [
    p("  "),
    st("const"),
    p(" "),
    v("session"),
    p(" = "),
    kw("await"),
    p(" "),
    fn("getSession"),
    b2("("),
    v("req"),
    b2(")"),
  ],
  authTs[5],
  [
    p("  "),
    kw("if"),
    p(" "),
    b2("("),
    p("!"),
    v("session"),
    p("?."),
    pr("userId"),
    b2(")"),
    p(" "),
    b2("{"),
  ],
  authTs[6],
  authTs[7],
  [p("  "), v("req"), p("."), pr("user"), p(" = "), v("session"), p("."), pr("user")],
  authTs[8],
  authTs[9],
];

export const ordersTs = {
  context: [
    [
      kw("export"),
      p(" "),
      st("async"),
      p(" "),
      st("function"),
      p(" "),
      fn("listOrders"),
      b1("("),
      v("req"),
      p(": "),
      ty("Request"),
      p(", "),
      v("res"),
      p(": "),
      ty("Response"),
      b1(")"),
      p(" "),
      b1("{"),
    ],
  ] as CodeLines,
  removed: [
    [
      p("  "),
      kw("await"),
      p(" "),
      fn("legacySession"),
      b2("("),
      v("req"),
      p(", "),
      v("res"),
      p(", "),
      b3("()"),
      p(" "),
      st("=>"),
      p(" "),
      b3("{}"),
      b2(")"),
    ],
    [
      p("  "),
      st("const"),
      p(" "),
      v("userId"),
      p(" = "),
      v("req"),
      p("."),
      v("session"),
      p("?."),
      pr("userId"),
    ],
  ] as CodeLines,
  added: [
    [
      p("  "),
      st("const"),
      p(" "),
      v("session"),
      p(" = "),
      kw("await"),
      p(" "),
      fn("getSession"),
      b2("("),
      v("req"),
      b2(")"),
    ],
    [p("  "), st("const"), p(" "), v("userId"), p(" = "), v("session"), p("?."), pr("userId")],
    [
      p("  "),
      kw("if"),
      p(" "),
      b2("("),
      p("!"),
      v("userId"),
      b2(")"),
      p(" "),
      kw("return"),
      p(" "),
      v("res"),
      p("."),
      fn("sendStatus"),
      b3("("),
      num("401"),
      b3(")"),
    ],
  ] as CodeLines,
  after: [
    [
      p("  "),
      st("const"),
      p(" "),
      v("orders"),
      p(" = "),
      kw("await"),
      p(" "),
      v("db"),
      p("."),
      v("orders"),
      p("."),
      fn("findMany"),
      b2("("),
      b3("{"),
      p(" "),
      pr("where"),
      p(": "),
      b1("{"),
      p(" "),
      v("userId"),
      p(" "),
      b1("}"),
      p(" "),
      b3("}"),
      b2(")"),
    ],
  ] as CodeLines,
};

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

export const lineText = (tokens: Token[]) => tokens.map(([, text]) => text).join("");
