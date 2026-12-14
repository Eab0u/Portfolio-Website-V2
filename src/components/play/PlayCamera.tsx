"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { cam, player } from "@/lib/play";
import { turnInput } from "@/lib/controls";
import { useFit } from "../scene/useFit";

const DIST = 7.2;
const HEIGHT = 3.6;
const AIM_Y = 1.7;
const want = new Vector3();

// Third-person chase camera. Drag (or Q and E) turns it around the avatar; movement keys follow its heading.
export default function PlayCamera() {
  const gl = useThree((s) => s.gl);
  const fit = useFit();
  const snap = useRef(true);
  useEffect(() => {
    const el = gl.domElement;
    let lastX = 0;
    const onDown = (e: PointerEvent) => (lastX = e.clientX);
    const onMove = (e: PointerEvent) => {
      if (e.buttons & 1) cam.yaw -= (e.clientX - lastX) * 0.006; // clientX deltas: movementX is unreliable on iOS
      lastX = e.clientX;
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
    };
  }, [gl]);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    cam.yaw += turnInput() * 1.9 * dt;
    const d = DIST + (1 - fit) * 3;
    want.set(player.x + Math.sin(cam.yaw) * d, HEIGHT + (1 - fit) * 1.2, player.z + Math.cos(cam.yaw) * d);
    if (snap.current) {
      state.camera.position.copy(want);
      snap.current = false;
    } else state.camera.position.lerp(want, 1 - Math.exp(-dt * 6));
    state.camera.lookAt(player.x, AIM_Y, player.z);
  });
  return null;
}
