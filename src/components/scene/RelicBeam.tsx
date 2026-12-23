"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, BufferAttribute, Color, CylinderGeometry, DoubleSide, type MeshBasicMaterial } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSettings } from "@/context/SettingsContext";
import { PALETTE } from "@/lib/palette";

const H = 3;

// Two crossing 3-sided prisms of mint light, glowing near the base and fading to nothing at both ends (vertex colors under
// additive blending). Opacity eases 0.25 to 0.4 over 6 s. Skipped on low quality, fixed at 0.325 under reduced motion.
export default function RelicBeam() {
  const { quality } = useSettings();
  const reduced = useReducedMotion();
  const mats = useRef<MeshBasicMaterial[]>([]);
  const geo = useMemo(() => {
    const g = new CylinderGeometry(0.05, 0.26, H, 3, 8, true);
    const pos = g.attributes.position;
    const mint = new Color(PALETTE.mint);
    const out = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const f = 1 - (pos.getY(i) + H / 2) / H; // 0 at the base, 1 at the top
      const c = mint.clone().multiplyScalar(Math.min(1, f * 6) * (1 - f) ** 2.2);
      out.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new BufferAttribute(out, 3));
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame((state) => {
    const o = reduced ? 0.325 : 0.325 + Math.sin(state.clock.elapsedTime * ((Math.PI * 2) / 6)) * 0.075;
    for (const m of mats.current) m.opacity = o;
  });
  if (quality === "low") return null;
  return (
    <group position={[-5.2, 0.2, -3]}>
      {[0, Math.PI / 3].map((r, i) => (
        <mesh key={r} geometry={geo} rotation={[0, r, 0]} raycast={() => null}>
          <meshBasicMaterial
            ref={(m) => { if (m) mats.current[i] = m; }}
            vertexColors transparent opacity={0.325} blending={AdditiveBlending} depthWrite={false} side={DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}
