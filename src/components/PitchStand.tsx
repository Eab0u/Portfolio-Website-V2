"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";

const SCALE = 0.075; // 3.4 model units wide becomes about 0.26, a little narrower than the pitch
const FRONT_Z = 0.66; // model z of the seat front (where the model's own pitch strip starts)

// The grandstand behind the pitch's back touchline, seats facing the pitch. The model's own pitch strip
// and base slab are hidden because the real pitch lies there. Static, so it shares the island bob.
export default function PitchStand({ d }: { d: number }) {
  const { scene } = useGLTF("/models/stand.glb");
  const copy = useMemo(() => {
    const c = scene.clone(true);
    ["Pitch", "Base"].forEach((n) => {
      const o = c.getObjectByName(n);
      if (o) o.visible = false;
    });
    return c;
  }, [scene]);
  return <primitive object={copy} scale={SCALE} position={[0, 0.002, -d / 2 - FRONT_Z * SCALE]} />;
}
