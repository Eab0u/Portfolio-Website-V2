"use client";

import { cycleTint } from "@/lib/relicTint";

// Keyboard route to the relic click. Like the other chrome buttons, `.chrome > button` in globals.css hides it until it has focus.
export default function RelicKey() {
  return (
    <button
      type="button"
      onClick={cycleTint}
      className="absolute right-32 top-14 z-30 rounded-full border border-[var(--accent)] bg-black/60 px-3 py-1.5 font-mono text-xs text-[var(--accent)] backdrop-blur focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
    >
      Change the beam color
    </button>
  );
}
