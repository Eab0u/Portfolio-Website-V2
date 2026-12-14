"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BackSide, Color, Float32BufferAttribute, SphereGeometry, type MeshBasicMaterial } from "three";
import { updateXf } from "@/lib/arenaXf";

// Dusk backdrop for island play: a coral horizon glow rising through violet into the night navy overhead. Fades in with the dive.
const STOPS = [
  [-0.15, "#ff9a5c"],
  [0.0, "#ff6b57"],
  [0.05, "#c0589b"],
  [0.12, "#8b5cff"],
  [0.28, "#2a2060"],
  [1.0, "#12122a"],
] as const;

function at(y: number) {
  let i = 0;
  while (i < STOPS.length - 2 && y > STOPS[i + 1][0]) i++;
  const [a, ca] = STOPS[i];
  const [b, cb] = STOPS[i + 1];
  const t = Math.min(1, Math.max(0, (y - a) / (b - a)));
  return new Color(ca).lerp(new Color(cb), t);
}

export default function SkyDome() {
  const mat = useRef<MeshBasicMaterial>(null);
  const geo = useMemo(() => {
    const g = new SphereGeometry(60, 24, 14);
    const p = g.attributes.position;
    const c: number[] = [];
    for (let i = 0; i < p.count; i++) {
      const k = at(p.getY(i) / 60);
      c.push(k.r, k.g, k.b);
    }
    g.setAttribute("color", new Float32BufferAttribute(c, 3));
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame(() => {
    if (mat.current) mat.current.opacity = Math.min(1, updateXf() * 1.4);
  });
  return (
    <mesh geometry={geo} frustumCulled={false} renderOrder={-10}>
      <meshBasicMaterial ref={mat} vertexColors side={BackSide} fog={false} depthWrite={false} transparent opacity={0} />
    </mesh>
  );
}
