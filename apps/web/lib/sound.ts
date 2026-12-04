"use client";

import { useSyncExternalStore } from "react";

// Decoded once and played through Web Audio, so there's no delay on click.
const KEY = "skins:sound";
const SRC = "/sounds/click.mp3";
const VOLUME = 0.45;

const listeners = new Set<() => void>();

function read() {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSoundEnabled(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep tabs in step when the preference changes in another one.
  const onStorage = (e: StorageEvent) => e.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSoundEnabled() {
  return useSyncExternalStore(subscribe, read, () => true);
}

export function soundEnabled() {
  return read();
}

let context: AudioContext | null = null;
let buffer: Promise<AudioBuffer | null> | null = null;

function load(ctx: AudioContext) {
  buffer ??= fetch(SRC)
    .then((r) => r.arrayBuffer())
    .then((data) => ctx.decodeAudioData(data))
    .catch(() => null);
  return buffer;
}

/** Warm up the decoder ahead of the first click. */
export function preloadClick() {
  if (typeof window === "undefined" || !("AudioContext" in window)) return;
  context ??= new AudioContext();
  void load(context);
}

export async function playClick() {
  if (typeof window === "undefined" || !("AudioContext" in window)) return;
  context ??= new AudioContext();
  if (context.state === "suspended") await context.resume();
  const sample = await load(context);
  if (!sample) return;
  const source = context.createBufferSource();
  const gain = context.createGain();
  gain.gain.value = VOLUME;
  source.buffer = sample;
  source.connect(gain).connect(context.destination);
  source.start();
}
