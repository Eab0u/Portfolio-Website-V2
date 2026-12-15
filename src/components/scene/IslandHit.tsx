"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { useCursor } from "@react-three/drei";
import { Select } from "@react-three/postprocessing";
import type { Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { currentPlay, isPlaying, playZ, type PlayId } from "@/lib/play";
import { setHover } from "@/lib/hover";
import { dive } from "@/lib/arenaXf";
import { warmIsland } from "@/lib/arenaAssets";

// Makes one island a single hover and click target: hover draws a white outline around it, click dives into it.
// The island itself hides the moment the dive starts, because its detailed arena grows out of the same spot.
export default function IslandHit({ id, children }: { id: PlayId; children: ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const ref = useRef<Group>(null);
  useCursor(hovered);
  useEffect(() => {
    if (!hovered) return;
    setHover(true);
    return () => setHover(false);
  }, [hovered]);
  useFrame(() => {
    if (ref.current) ref.current.visible = !(currentPlay() === id && playZ.z > 0.02);
    if (hovered && isPlaying()) setHovered(false); // no outlines while diving or walking
  });
  return (
    <group
      ref={ref}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (!isPlaying()) {
          setHovered(true);
          warmIsland(id, true); // start fetching its models before the click
        }
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta < 8 && !isPlaying()) dive(id, reduced); // a drag is not a click
      }}
    >
      <Select enabled={hovered}>{children}</Select>
    </group>
  );
}
