"use client";

import { Html } from "@react-three/drei";
import { STOPS } from "@/lib/islands";

// Small name tags floating over the district islands. Text only for now, so they ignore the pointer.
export default function IslandLabels() {
  return (
    <>
      {STOPS.map(({ id, name, pos, lift }) => (
        <Html key={id} position={[pos[0], pos[1] + lift, pos[2]]} center zIndexRange={[10, 0]} className="pointer-events-none">
          <span className="whitespace-nowrap rounded-full border border-[var(--accent)]/60 bg-black/40 px-2 py-0.5 font-mono text-[11px] text-[var(--accent)] backdrop-blur">
            {name}
          </span>
        </Html>
      ))}
    </>
  );
}
