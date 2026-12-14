"use client";

import { useEffect, useRef } from "react";
import { Html } from "@react-three/drei";
import { Vector3, type Group } from "three";
import { STOPS } from "@/lib/islands";
import { registerAnchor, registerStop } from "@/lib/focus";

function Label({ id, name, position, lift }: { id: string; name: string; position: [number, number, number]; lift: number }) {
  const ref = useRef<Group>(null);
  useEffect(() => {
    const a = registerStop(id, () => ref.current?.getWorldPosition(new Vector3()) ?? new Vector3());
    // The island top sits `lift` below the label, in the satellites' scaled space.
    const b = registerAnchor(id, () => {
      const g = ref.current;
      const p = g?.getWorldPosition(new Vector3()) ?? new Vector3();
      const k = g?.getWorldScale(new Vector3()).x ?? 1;
      p.y -= lift * k;
      return { p, k };
    });
    return () => {
      a();
      b();
    };
  }, [id, lift]);
  return (
    <group ref={ref} position={position}>
      <Html center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
        <span className="label-chip whitespace-nowrap font-mono text-[11px] text-[var(--accent)] [text-shadow:0_0_6px_#000]">{name}</span>
      </Html>
    </group>
  );
}

// Island names floating over the district islands (just text: hover an island to outline it, click to dive in).
export default function IslandLabels() {
  return (
    <>
      {STOPS.map(({ id, name, pos, lift }) => (
        <Label key={id} id={id} name={name} position={[pos[0], pos[1] + lift, pos[2]]} lift={lift} />
      ))}
    </>
  );
}
