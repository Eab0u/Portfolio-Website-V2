"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { reveal } from "@/lib/sceneReady";
import { target, updateXf } from "@/lib/arenaXf";
import { isPlaying } from "@/lib/play";

const back = (k: number) => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; // overshoots a little, then settles at 1

// Holds the real world: shrunk to nothing while the loader plays (so its shaders and buffers are ready), pops in when the
// preloader leaves. During a dive into an island it shrinks toward that island, and once the dive is done it parks far away.
export default function RevealGroup({ children }: { children: ReactNode }) {
  const ref = useRef<Group>(null);
  const reduced = useReducedMotion();
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const lt = reveal.start < 0 ? 0 : reduced ? 1 : Math.min(1, (reveal.start >= 0 ? performance.now() - reveal.start - 250 : 0) / 900);
    const e = isPlaying() ? updateXf() : 0;
    const so = Math.max(0.001, back(Math.max(0, lt)) * (1 - 0.94 * e));
    const gone = e >= 0.999;
    g.visible = !gone;
    g.scale.setScalar(so);
    // Shrink about the island being entered: pos = P * (1 - scale).
    g.position.set(target.x * (1 - so) * (e > 0 ? 1 : 0), gone ? -500 : target.y * (1 - so) * (e > 0 ? 1 : 0), target.z * (1 - so) * (e > 0 ? 1 : 0));
  });
  return (
    <group ref={ref} visible={false}>
      {children}
    </group>
  );
}
