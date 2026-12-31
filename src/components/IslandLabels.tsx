"use client";

import { useEffect, useRef } from "react";
import { Html } from "@react-three/drei";
import { Vector3, type Camera, type Group, type Object3D } from "three";
import { STOPS } from "@/lib/islands";
import { registerAnchor, registerStop } from "@/lib/focus";

const _v = new Vector3();
// Same projection as drei's default, then the centre is clamped so the chip stays 8 px inside the viewport.
function clampToView(obj: Object3D, camera: Camera, size: { width: number; height: number }, chip: HTMLElement | null): [number, number] {
  const p = _v.setFromMatrixPosition(obj.matrixWorld).project(camera);
  const half = (chip?.offsetWidth ?? 0) / 2 + 8;
  const x = (p.x * size.width) / 2 + size.width / 2;
  return [Math.min(Math.max(x, half), size.width - half), (-p.y * size.height) / 2 + size.height / 2];
}

// Below 480 px the Racing and Football chips would overlap, so they slide 14 px apart.
const STAGGER: Record<string, string> = { racing: "max-[479px]:-translate-y-[14px]", football: "max-[479px]:translate-y-[14px]" };

function Label({ id, name, position, lift }: { id: string; name: string; position: [number, number, number]; lift: number }) {
  const ref = useRef<Group>(null);
  const chip = useRef<HTMLSpanElement>(null);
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
      <Html center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }} calculatePosition={(o, c, sz) => clampToView(o, c, sz, chip.current)}>
        <span ref={chip} className={`label-chip inline-block ${STAGGER[id] ?? ""} whitespace-nowrap font-mono text-[11px] max-[479px]:text-[10px] text-[var(--accent)] [text-shadow:0_0_6px_#000] max-[479px]:[text-shadow:0_0_4px_rgba(10,11,16,0.8),0_1px_2px_rgba(10,11,16,0.8)]`}>{name}</span>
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
