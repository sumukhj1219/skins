"use client";

import { useSearchParams } from "next/navigation";
import type { Theme, ThemeMode } from "@skins/themes";
import { select, useSelectedMode, useSelectedTheme } from "./selection";
import { TargetTabs, type TargetPanel } from "./target-tabs";
import { ExportButtons, InstallCommand, InstallHint, useThemeFile } from "./export-controls";
import { ModeToggle } from "./theme-controls";
import { themeVars } from "./theme";

export function PreviewStudio({ themes, panels }: { themes: Theme[]; panels: TargetPanel[] }) {
  const params = useSearchParams();
  const themeId = useSelectedTheme(themes.map((t) => t.id));
  const theme = themes.find((t) => t.id === themeId)!;
  const mode: ThemeMode = useSelectedMode();
  const app = panels.find((p) => p.id === params.get("app"))?.id ?? panels[0].id;
  const file = useThemeFile(theme, mode, app);

  return (
    <div className="w-full" data-mode={mode} style={themeVars(theme.variants[mode])}>
      <TargetTabs
        panels={panels}
        active={app}
        onChange={(id) => select("app", id)}
        trailing={
          <>
            <ModeToggle mode={mode} onChange={(m) => select("mode", m)} />
            {file && (
              <>
                <span aria-hidden className="mx-2 h-5 w-px bg-foreground/15" />
                <ExportButtons file={file} />
              </>
            )}
          </>
        }
        footer={
          <div className="flex max-w-full flex-col items-center gap-3">
            <InstallCommand
              theme={theme}
              mode={mode}
              tool={file && panels.find((p) => p.id === app)}
            />
            {file && <InstallHint file={file} />}
          </div>
        }
      />
    </div>
  );
}
