"use client";

import { useLayoutEffect } from "react";
import { resetPlayer, usePlay } from "@/lib/play";
import Arena from "./Arena";
import PlayCamera from "./PlayCamera";
import Player from "./Player";
import SkyDome from "./SkyDome";

// Everything that exists while the visitor walks on an island. Mounts only in play mode.
export default function PlayWorld() {
  const id = usePlay();
  useLayoutEffect(() => {
    if (id) resetPlayer();
  }, [id]);
  if (!id) return null;
  return (
    <>
      <SkyDome />
      <directionalLight position={[-5, 4, 3]} intensity={2.2} color="#ffcf8a" />
      <PlayCamera />
      <Arena id={id} />
      <Player color="#3d8bff" />
    </>
  );
}
