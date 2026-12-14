"use client";

import { useEffect, useMemo } from "react";
import { facetDisc } from "@/lib/facetDisc";
import { ARENA_R, type PlayId } from "@/lib/play";
import ArenaRim from "./ArenaRim";
import { THEME } from "./arenaTheme";

// A level, floating disc to walk on: three-tone faceted top, a sand or coral lip, a violet rock skirt and glowing studs.
export default function Arena({ id, children }: { id: PlayId; children?: React.ReactNode }) {
  const t = THEME[id];
  const top = useMemo(() => facetDisc(ARENA_R + 0.2, 6, 28, t.shades, t.center, 1.3, id.length), [t, id]);
  useEffect(() => () => top.dispose(), [top]);
  return (
    <group>
      <mesh geometry={top}>
        <meshStandardMaterial vertexColors flatShading />
      </mesh>
      <mesh position={[0, -0.32, 0]}>
        <cylinderGeometry args={[ARENA_R + 0.55, ARENA_R + 0.35, 0.44, 14]} />
        <meshStandardMaterial color={t.lip} flatShading />
      </mesh>
      <mesh position={[0, -1.3, 0]} rotation={[Math.PI, 0.2, 0]}>
        <coneGeometry args={[ARENA_R + 0.35, 2.2, 9]} />
        <meshStandardMaterial color={t.rock} flatShading />
      </mesh>
      <mesh position={[0, -3.6, 0]} rotation={[Math.PI, 0.5, 0]}>
        <coneGeometry args={[ARENA_R * 0.62, 3.2, 7]} />
        <meshStandardMaterial color={t.rock2} flatShading />
      </mesh>
      <ArenaRim id={id} />
      {children}
    </group>
  );
}
