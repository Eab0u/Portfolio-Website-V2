"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Quaternion, Vector3 } from "three";
import { cam, player } from "@/lib/play";
import { turnInput } from "@/lib/controls";
import { updateXf, xf } from "@/lib/arenaXf";
import { useFit } from "../scene/useFit";

const DIST = 7.2;
const HEIGHT = 3.6;
const AIM_Y = 1.7;
const local = new Vector3();
const want = new Vector3();
const aim = new Vector3();
const from = new Vector3();
const fromQ = new Quaternion();
const toQ = new Quaternion();

// Third-person chase camera, in the arena's own (scaled) space. During the dive it blends from the overview camera (which the
// CameraRig placed this frame) into the chase pose, so there is no cut. Drag (or Q and E) turns it around the avatar.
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
    const e = updateXf();
    cam.yaw += turnInput() * 1.9 * dt;
    const d = DIST + (1 - fit) * 3;
    want.set(player.x + Math.sin(cam.yaw) * d, HEIGHT + (1 - fit) * 1.2, player.z + Math.cos(cam.yaw) * d);
    if (snap.current) {
      local.copy(want);
      snap.current = false;
    } else local.lerp(want, 1 - Math.exp(-dt * 6));
    const c = state.camera;
    from.copy(c.position);
    fromQ.copy(c.quaternion);
    c.position.set(xf.x + local.x * xf.s, xf.y + local.y * xf.s, xf.z + local.z * xf.s);
    c.lookAt(aim.set(xf.x + player.x * xf.s, xf.y + AIM_Y * xf.s, xf.z + player.z * xf.s));
    toQ.copy(c.quaternion);
    c.position.lerpVectors(from, c.position, e);
    c.quaternion.slerpQuaternions(fromQ, toQ, e);
  });
  return null;
}
