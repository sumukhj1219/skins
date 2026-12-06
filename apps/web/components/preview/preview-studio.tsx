"use client";

import {
  gradient as gradientOf,
  gradientBackground,
  type Theme,
  type ThemeMode,
} from "@skins/themes";
import { gradientTargets, isTarget } from "@skins/themes/adapters";
import type { CSSProperties } from "react";
import {
  select,
  useGradient,
  useSelectedApp,
  useSelectedMode,
  useSelectedTheme,
} from "./selection";
import { TargetTabs, type TargetPanel } from "./target-tabs";
import { InstallCommand, InstallHint, useThemeFile, WindowsInstall } from "./export-controls";
import { usePlatform } from "./platform";
import { themeFilePath } from "@/lib/site";
import { GradientToggle, ModeToggle } from "./theme-controls";
import { themeVars } from "./theme";

export function PreviewStudio({ themes, panels }: { themes: Theme[]; panels: TargetPanel[] }) {
  const themeId = useSelectedTheme(themes.map((t) => t.id));
  const theme = themes.find((t) => t.id === themeId)!;
  const mode: ThemeMode = useSelectedMode();
  const app = useSelectedApp(panels.map((p) => p.id));
  const gradient = useGradient();
  const hasGradient = isTarget(app) && gradientTargets.includes(app);
  const showGradient = gradient && hasGradient;
  const file = useThemeFile(theme, mode, app, showGradient);
  const platform = usePlatform();
  const href = themeFilePath(theme.id, app, mode) + (showGradient ? "/gradient" : "");
  // Read by the T3 Code and Ghostty previews; "none" keeps them solid.
  const style = {
    ...themeVars(theme.variants[mode]),
    "--p-gradient": showGradient ? gradientBackground(gradientOf(theme, mode)) : "none",
  } as CSSProperties;

  return (
    <div className="w-full" data-mode={mode} style={style}>
      <TargetTabs
        panels={panels}
        active={app}
        onChange={(id) => select("app", id)}
        trailing={
          <>
            <span aria-hidden className="mx-1 h-5 w-px bg-foreground/15" />
            <ModeToggle mode={mode} onChange={(m) => select("mode", m)} />
            {hasGradient && (
              <GradientToggle
                on={gradient}
                onChange={(on) => select("gradient", on ? "1" : null)}
              />
            )}
          </>
        }
        footer={
          <div className="flex max-w-full flex-col items-center gap-3">
            {platform === "windows" ? (
              <WindowsInstall
                file={app === "t3-code" ? file : undefined}
                href={href}
                onShowT3={() => select("app", "t3-code")}
              />
            ) : (
              <>
                <InstallCommand theme={theme} tool={app} mode={mode} gradient={showGradient} />
                {file && <InstallHint file={file} href={href} />}
              </>
            )}
          </div>
        }
      />
    </div>
  );
}
