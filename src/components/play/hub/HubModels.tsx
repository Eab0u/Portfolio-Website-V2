"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { openPanel } from "@/lib/panelBus";
import { useSpot } from "./useSpot";
import Tag from "./Tag";

for (const n of ["signboard", "mailbox", "lamp"]) useGLTF.preload(`/models/hub-${n}.glb`);

function Model({ file }: { file: string }) {
  const { scene } = useGLTF(file);
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} />;
}

// About: a painted signboard on two posts, turned to face the plaza.
export function Signboard({ x, z, ry }: { x: number; z: number; ry: number }) {
  useSpot({ id: "about", x, z, r: 1.7, label: "Read the About board", onUse: () => openPanel("about") });
  return (
    <group position={[x, 0, z]} rotation={[0, ry, 0]} scale={1.15}>
      <Model file="/models/hub-signboard.glb" />
      <Tag y={2.7}>About</Tag>
    </group>
  );
}

// Contact: a mailbox on a post with its flag up.
export function Mailbox({ x, z, ry }: { x: number; z: number; ry: number }) {
  useSpot({ id: "contact", x, z, r: 1.4, label: "Check the mailbox", onUse: () => openPanel("contact") });
  return (
    <group position={[x, 0, z]} rotation={[0, ry, 0]} scale={1.15}>
      <Model file="/models/hub-mailbox.glb" />
      <Tag y={2.5}>Contact</Tag>
    </group>
  );
}

// Help: a tall lantern lamp that glows.
export function Lamp({ x, z }: { x: number; z: number }) {
  useSpot({ id: "help", x, z, r: 1.5, label: "Ask the lamp for help", onUse: () => openPanel("help") });
  return (
    <group position={[x, 0, z]} scale={1.1}>
      <Model file="/models/hub-lamp.glb" />
      <pointLight position={[0, 2.0, 0]} color="#ffd23f" intensity={4} distance={5} />
      <Tag y={3.0}>Help</Tag>
    </group>
  );
}
