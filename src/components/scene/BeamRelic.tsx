"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useCursor, useGLTF } from "@react-three/drei";
import { AdditiveBlending, MathUtils, type Group, type Mesh, type MeshBasicMaterial } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PALETTE } from "@/lib/palette";
import { cycleTint } from "@/lib/relicTint";

const BASE_Y = -0.9;
const SCALE = 0.35;

useGLTF.preload("/models/relic.glb");

// The relic floats at the base of the light beam: spins 0.2 rad/s, bobs 0.06; static under reduced motion. No light of its own:
// the scene already has four point lights on high quality (pointer, hub hover, market, pitch), so its own emissive core does the glow.
export default function BeamRelic() {
  const reduced = useReducedMotion();
  const ref = useRef<Group>(null);
  const ring = useRef<Mesh>(null);
  const ringMat = useRef<MeshBasicMaterial>(null);
  const clock = useThree((s) => s.clock);
  const [hover, setHover] = useState(false);
  useCursor(hover);
  const t0 = useRef(-1); // clock time of the last click, -1 when idle
  const { scene } = useGLTF("/models/relic.glb");
  const copy = useMemo(() => scene.clone(true), [scene]);
  useFrame((state, dt) => {
    const g = ref.current;
    if (g && !reduced) {
      g.rotation.y += dt * 0.2;
      g.position.y = BASE_Y + Math.sin(state.clock.elapsedTime * 1.2) * 0.06;
      g.scale.setScalar(MathUtils.damp(g.scale.x, hover ? SCALE * 1.15 : SCALE, 10, dt)); // hover hint
    }
    // Click ripple: a ring grows 0.2 to 1 (ease-out) and fades over 0.6 s. Reduced motion: one 0.2 s flash at a fixed size.
    const r = ring.current, m = ringMat.current;
    if (!r || !m || t0.current < 0) return;
    const p = (state.clock.elapsedTime - t0.current) / (reduced ? 0.2 : 0.6);
    if (p >= 1) { t0.current = -1; r.visible = false; return; }
    r.scale.setScalar(reduced ? 0.6 : 0.2 + 0.8 * (1 - (1 - p) ** 3)); // ease-out growth
    m.opacity = reduced ? 1 - p : Math.min(1, 1.5 * (1 - p)); // full for the first third, then fade out
  });
  return (
    <group ref={ref} position={[-5.2, BASE_Y, -3]} scale={SCALE}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
      onClick={(e) => {
        e.stopPropagation();
        t0.current = clock.elapsedTime;
        cycleTint();
        if (ring.current) ring.current.visible = true;
      }}>
      <primitive object={copy} />
      <mesh ref={ring} visible={false} rotation={[0.3, 0, 0]} raycast={() => null}>
        <torusGeometry args={[1.6, 0.12, 6, 24]} />
        <meshBasicMaterial ref={ringMat} color={PALETTE.mint} toneMapped={false} transparent blending={AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}
