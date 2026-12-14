"use client";

import { STOPS } from "@/lib/islands";
import { dive } from "@/lib/arenaXf";
import type { PlayId } from "@/lib/play";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Keyboard and screen reader way into every island: visually hidden buttons that appear when focused.
export default function IslandNav() {
  const reduced = useReducedMotion();
  const all = [{ id: "hub", name: "Hub" }, ...STOPS.map((s) => ({ id: s.id, name: s.name }))];
  return (
    <nav aria-label="Enter an island" className="island-nav">
      {all.map((s) => (
        <button key={s.id} type="button" onClick={() => dive(s.id as PlayId, reduced)} aria-label={`Enter ${s.name}`}>
          {s.name}
        </button>
      ))}
    </nav>
  );
}
