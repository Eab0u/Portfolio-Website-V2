"use client";

import { useEffect, useRef } from "react";
import { Html } from "@react-three/drei";
import { Vector3, type Group } from "three";
import { STOPS } from "@/lib/islands";
import { flyTo, registerStop } from "@/lib/focus";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function Label({ id, name, position }: { id: string; name: string; position: [number, number, number] }) {
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  useEffect(() => registerStop(id, () => ref.current?.getWorldPosition(new Vector3()) ?? new Vector3()), [id]);
  return (
    <group ref={ref} position={position}>
      <Html center zIndexRange={[10, 0]}>
        <button
          type="button"
          onClick={() => ref.current && flyTo(ref.current.getWorldPosition(new Vector3()), reduced, id)}
          className="label-chip whitespace-nowrap rounded-full border border-[var(--accent)]/60 bg-black/40 px-2 py-0.5 font-mono text-[11px] text-[var(--accent)] backdrop-blur transition hover:bg-[var(--accent)]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
        >
          {name}
        </button>
      </Html>
    </group>
  );
}

// Name tags floating over the district islands. Clicking one flies the camera to that island.
export default function IslandLabels() {
  return (
    <>
      {STOPS.map(({ id, name, pos, lift }) => (
        <Label key={id} id={id} name={name} position={[pos[0], pos[1] + lift, pos[2]]} />
      ))}
    </>
  );
}
