"use client";

import { flyHome, useFocused } from "@/lib/focus";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Appears while the camera is on an island and flies it back to the hub view.
export default function BackToHub() {
  const focused = useFocused();
  const reduced = useReducedMotion();
  if (!focused) return null;
  return (
    <button
      type="button"
      onClick={() => flyHome(reduced)}
      className="absolute left-1/2 top-[7.5rem] -translate-x-1/2 z-30 sm:top-4 rounded-full border border-[var(--accent)] bg-black/30 px-3 py-1.5 font-mono text-xs max-[479px]:px-2.5 max-[479px]:text-[11px] text-[var(--accent)] backdrop-blur transition hover:bg-[var(--accent)]/15 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
    >
      <span aria-hidden>← </span>back to hub
    </button>
  );
}
