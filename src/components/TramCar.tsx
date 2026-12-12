"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useCursor } from "@react-three/drei";
import { BoxGeometry, ExtrudeGeometry, MeshStandardMaterial, Shape, type Group } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import TramPuffs from "./TramPuffs";
import { PALETTE } from "@/lib/palette";

const R = 5.4; // same oval as TramLoop
const SQUASH = 0.5;
const SPEED = 0.07; // radians per second, a slow glide
const C = 0.035; // body corner chamfer

// The body profile (length by height) with its four corners cut, extruded across the car.
const makeBody = () => {
  const [x, y] = [0.3, 0.06];
  const shape = new Shape().moveTo(-x + C, -y).lineTo(x - C, -y).lineTo(x, -y + C).lineTo(x, y - C).lineTo(x - C, y).lineTo(-x + C, y).lineTo(-x, y - C).lineTo(-x, -y + C).closePath();
  return new ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: false }).translate(0, 0, -0.11);
};
const STOP_MS = 2000; // a click holds the car this long
const WINDOWS = [-0.21, -0.07, 0.07, 0.21];

const place = (g: Group, a: number) => {
  g.position.set(Math.cos(a) * R, 0.1, Math.sin(a) * R * SQUASH);
  g.rotation.y = Math.atan2(-Math.cos(a) * SQUASH, -Math.sin(a)); // nose along the direction of travel
};

// A generic tram car: a mint body, offWhite roof, four ice windows and a coral nose wedge. It glides around the TramLoop
// oval and parks at a fixed spot under reduced motion.
// Hovering shows a pointer cursor and a soft ice rim; a click holds it still for 2 s and puffs six shards. Render it inside the TramLoop group so the offsets match.
export default function TramCar() {
  const car = useRef<Group>(null);
  const reduced = useReducedMotion();
  const [hover, setHover] = useState(false);
  const angle = useRef(0);
  const stopUntil = useRef(0);
  const puffAt = useRef(-1e9); // when the last click puffed
  useCursor(hover);
  // The four window boxes merged into one geometry, so the glass is one draw call.
  const win = useMemo(() => mergeGeometries(WINDOWS.map((x) => new BoxGeometry(0.09, 0.06, 0.25).translate(x, 0.02, 0))), []);
  const body = useMemo(() => makeBody(), []);
  const mats = useMemo(
    () => ({
      roof: new MeshStandardMaterial({ color: PALETTE.offWhite, flatShading: true }),
      glass: new MeshStandardMaterial({ color: PALETTE.ice, emissive: PALETTE.ice, emissiveIntensity: 0.5, flatShading: true }),
      nose: new MeshStandardMaterial({ color: PALETTE.coral, flatShading: true }),
    }),
    [],
  );
  useEffect(() => () => { win.dispose(); body.dispose(); Object.values(mats).forEach((m) => m.dispose()); }, [win, body, mats]);
  useEffect(() => {
    if (reduced) angle.current = 0.6;
    if (car.current) place(car.current, angle.current);
  }, [reduced]);
  useFrame((_, delta) => {
    if (!car.current || reduced) return;
    if (performance.now() >= stopUntil.current) angle.current += Math.min(delta, 0.1) * SPEED;
    place(car.current, angle.current);
  });
  return (
    <group
      ref={car}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
      onClick={(e) => { e.stopPropagation(); puffAt.current = performance.now(); stopUntil.current = puffAt.current + STOP_MS; }}
    >
      <mesh geometry={body}>
        <meshStandardMaterial color={PALETTE.mint} emissive={PALETTE.ice} emissiveIntensity={hover ? 0.35 : 0} flatShading />
      </mesh>
      <mesh material={mats.roof} position={[0, 0.08, 0]}><boxGeometry args={[0.5, 0.04, 0.2]} /></mesh>
      <mesh geometry={win} material={mats.glass} />
      <TramPuffs startRef={puffAt} />
      <mesh material={mats.nose} position={[0.36, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.1, 0.14, 4]} /></mesh>
    </group>
  );
}
