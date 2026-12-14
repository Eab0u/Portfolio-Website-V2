"use client";

import { flyHome, focusedIdNow, useFocusedId } from "@/lib/focus";
import { enterPlay, usePlay, withVeil, type PlayId } from "@/lib/play";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PILL =
  "rounded-full border border-[var(--accent)] bg-black/30 px-3 py-1.5 font-mono text-xs max-[479px]:px-2.5 max-[479px]:text-[11px] text-[var(--accent)] backdrop-blur transition hover:bg-[var(--accent)]/15 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]";

// Appears while the camera is on an island: fly back to the hub view, or step onto the island and walk around it.
export default function BackToHub() {
  const id = useFocusedId();
  const playing = usePlay() !== null;
  const reduced = useReducedMotion();
  if (!id || playing) return null;
  return (
    <div className="absolute left-1/2 top-[7.5rem] z-30 flex -translate-x-1/2 gap-2 sm:top-4">
      <button type="button" onClick={() => flyHome(reduced)} className={PILL}>
        <span aria-hidden>← </span>back to hub
      </button>
      <button type="button" data-enter-island onClick={() => withVeil(() => { const f = focusedIdNow(); if (f) enterPlay(f as PlayId); }, reduced)} className={`${PILL} bg-[var(--accent)]/20`}>
        Step onto island
      </button>
    </div>
  );
}
