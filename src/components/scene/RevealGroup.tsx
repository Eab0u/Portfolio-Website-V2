"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { reveal } from "@/lib/sceneReady";

const back = (k: number) => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; // overshoots a little, then settles at 1

// Holds the real world: shrunk to nothing while the loader plays (so its shaders and buffers are ready), pops in when the preloader leaves. `parked` moves it far away (and hides it) during island play.
export default function RevealGroup({ parked, children }: { parked: boolean; children: ReactNode }) {
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const lt = reveal.start < 0 ? 0 : reduced ? 1 : Math.min(1, (performance.now() - reveal.start - 250) / 900);
    g.visible = !parked;
    g.scale.setScalar(Math.max(0.001, back(Math.max(0, lt))));
    g.position.y = parked ? -500 : 0;
  });
  return (
    <group ref={ref} visible={false}>
      {children}
    </group>
  );
}
