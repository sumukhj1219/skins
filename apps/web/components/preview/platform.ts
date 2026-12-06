"use client";

import { useSyncExternalStore } from "react";

/**
 * The visitor's OS family. The CLI runs on macOS and Linux only; on Windows
 * the site offers the T3 Code file instead (Ghostty has no Windows build).
 */
export type Platform = "unix" | "windows";

const subscribe = () => () => {};

function read(): Platform {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const name = nav.userAgentData?.platform || nav.userAgent;
  return /windows|win32|win64/i.test(name) ? "windows" : "unix";
}

/** "unix" on the server and during hydration, then the real platform. */
export function usePlatform(): Platform {
  return useSyncExternalStore(subscribe, read, () => "unix");
}
