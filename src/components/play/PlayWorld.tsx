"use client";

import { Suspense, useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { DirectionalLight, Group } from "three";
import { clearSpots, updateSpots } from "@/lib/interact";
import { playReady, usePlay } from "@/lib/play";
import { updateXf, xf } from "@/lib/arenaXf";
import Arena from "./Arena";
import HubArena from "./hub/HubArena";
import RacingArena from "./racing/RacingArena";
import VolleyArena from "./volley/VolleyArena";
import FootballArena from "./football/FootballArena";
import MarketArena from "./market/MarketArena";
import PlayCamera from "./PlayCamera";
import Player from "./Player";
import SkyDome from "./SkyDome";

// Everything that exists while the visitor is on an island. It grows out of the island in the overview (the xf transform)
// and fills the world when the dive ends.
export default function PlayWorld() {
  const id = usePlay();
  const root = useRef<Group>(null);
  const sun = useRef<DirectionalLight>(null);
  useFrame(() => {
    if (!id) return;
    const e = updateXf();
    const g = root.current;
    if (g) {
      g.position.set(xf.x, xf.y, xf.z);
      g.scale.setScalar(xf.s);
    }
    if (sun.current) sun.current.intensity = 2.2 * e;
    if (playReady()) updateSpots();
  });
  useLayoutEffect(() => clearSpots, [id]);
  // The sun stays mounted (at 0 intensity when idle) so the light count never changes and nothing recompiles mid-dive.
  const light = <directionalLight ref={sun} position={[-5, 4, 3]} intensity={0} color="#ffcf8a" />;
  if (!id) return light;
  return (
    <>
      <SkyDome />
      {light}
      <PlayCamera />
      <group ref={root}>
        <Suspense fallback={null}>
        <Arena id={id}>{id === "hub" && <HubArena />}{id === "racing" && <RacingArena />}{id === "volleyball" && <VolleyArena />}{id === "football" && <FootballArena />}{id === "market" && <MarketArena />}</Arena>
        <Player footballer={id === "football"} />
        </Suspense>
      </group>
    </>
  );
}
