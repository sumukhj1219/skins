import { ClaudeCodePreview } from "./claude-code-preview";
import { CursorPreview } from "./cursor-preview";
import { T3CodePreview } from "./t3-code-preview";
import { VSCodePreview } from "./vscode-preview";
import { TargetTabs } from "./target-tabs";
import { ZedPreview } from "./zed-preview";
import { macFallback, zedMono, zedSans } from "./fonts";
import { supabaseDark, themeVars } from "./theme";

/** Target tabs plus the themed preview. Theme colors stay inside this block. */
export function PreviewSection() {
  return (
    <section
      aria-label="Theme preview"
      className={`w-full max-w-6xl ${macFallback.variable} ${zedSans.variable} ${zedMono.variable}`}
      style={themeVars(supabaseDark)}
    >
      <TargetTabs
        panels={[
          { id: "vscode", label: "VS Code", content: <VSCodePreview /> },
          { id: "cursor", label: "Cursor", content: <CursorPreview /> },
          { id: "zed", label: "Zed", content: <ZedPreview /> },
          { id: "claude-code", label: "Claude Code", content: <ClaudeCodePreview /> },
          { id: "t3-code", label: "T3 Code", content: <T3CodePreview /> },
        ]}
      />
    </section>
  );
}
