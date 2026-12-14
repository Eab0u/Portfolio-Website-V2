"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Object3D } from "three";
import { player, PLAYER_SPEED } from "@/lib/play";

const SCALE = 1.25; // the model is 1.0 tall; the world is built for a slightly bigger traveler

// The traveler model with a simple walk cycle: arms and legs swing, the pack and scarf sway.
export default function Traveler({ reduced, footballer = false }: { reduced: boolean; footballer?: boolean }) {
  const { scene } = useGLTF(footballer ? "/models/player.glb" : "/models/traveler.glb");
  const model = useMemo(() => {
    const m = scene.clone(true);
    ["Grass", "Ball"].forEach((n) => { const o = m.getObjectByName(n); if (o) o.visible = false; }); // the display base and ball of the footballer model
    return m;
  }, [scene]);
  const parts = useRef<Record<string, Object3D | undefined>>({});
  useEffect(() => {
    for (const n of ["armL", "armR", "legL", "legR", "pack", "scarf", "head"]) parts.current[n] = model.getObjectByName(n);
  }, [model]);
  useFrame((state) => {
    const p = parts.current;
    const walk = reduced ? 0 : Math.min(1, player.speed / PLAYER_SPEED);
    const t = state.clock.elapsedTime * 9;
    const sw = Math.sin(t) * 0.7 * walk;
    if (p.legL) p.legL.rotation.x = sw;
    if (p.legR) p.legR.rotation.x = -sw;
    if (p.armL) p.armL.rotation.x = -sw * 0.9;
    if (p.armR) p.armR.rotation.x = sw * 0.9;
    if (p.pack) p.pack.rotation.x = Math.abs(Math.sin(t)) * 0.08 * walk;
    if (p.scarf) p.scarf.rotation.x = Math.sin(t - 1) * 0.15 * walk;
    if (p.head) p.head.rotation.z = Math.sin(t * 0.5) * 0.04 * walk;
  });
  return <primitive object={model} scale={footballer ? 0.6 : SCALE} />;
}
