"use client";

import { SpeakerHighIcon, SpeakerSlashIcon } from "@phosphor-icons/react";
import { navButton } from "@/components/ui/badge";
import { playClick, setSoundEnabled, useSoundEnabled } from "@/lib/sound";

/** Navbar button that turns click sounds on and off. */
export function SoundToggle() {
  const on = useSoundEnabled();
  return (
    <button
      type="button"
      data-sound-toggle
      aria-pressed={on}
      aria-label={on ? "Turn click sounds off" : "Turn click sounds on"}
      title={on ? "Sound on" : "Sound off"}
      onClick={() => {
        setSoundEnabled(!on);
        // Confirm by sound when switching on.
        if (!on) void playClick();
      }}
      className={navButton({ square: true })}
    >
      {on ? <SpeakerHighIcon size={18} /> : <SpeakerSlashIcon size={18} />}
    </button>
  );
}
