"use client";

import { useState } from "react";
import { go } from "@/lib/focus";
import { NAMES, TOUR } from "@/lib/islands";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PILL = "rounded-full border border-[var(--accent)] bg-black/70 px-3 py-1.5 font-mono text-xs text-[var(--accent)] backdrop-blur transition hover:bg-[var(--accent)]/15 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]";

// A small map in the bottom left corner: lists the islands in tour order, click to fly there.
export default function IslandMap() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return (
    <div className="absolute bottom-4 left-4 z-30 flex flex-col items-start gap-1.5">
      {open && (
        <ul aria-label="Islands" className="flex flex-col items-start gap-1.5">
          {TOUR.map((id) => (
            <li key={id}>
              <button type="button" onClick={() => {
                  go(id, reduced);
                  setOpen(false);
                }} className={PILL}>
                {NAMES[id]}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className={PILL}>
        <span aria-hidden>◆ </span>map
      </button>
    </div>
  );
}
