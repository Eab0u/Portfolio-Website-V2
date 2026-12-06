"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BoxGeometry, ExtrudeGeometry, MeshStandardMaterial, Shape, type Group } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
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
const WINDOWS = [-0.21, -0.07, 0.07, 0.21];

const place = (g: Group, a: number) => {
  g.position.set(Math.cos(a) * R, 0.1, Math.sin(a) * R * SQUASH);
  g.rotation.y = Math.atan2(-Math.cos(a) * SQUASH, -Math.sin(a)); // nose along the direction of travel
};

// A generic tram car: a mint body, offWhite roof, four ice windows and a coral nose wedge. It glides around the TramLoop
// oval and parks at a fixed spot under reduced motion. Render it inside the TramLoop group so the offsets match.
export default function TramCar() {
  const car = useRef<Group>(null);
  const reduced = useReducedMotion();
  const win = useMemo(() => new BoxGeometry(0.09, 0.06, 0.25), []);
  const body = useMemo(() => makeBody(), []);
  const mats = useMemo(
    () => ({
      body: new MeshStandardMaterial({ color: PALETTE.mint, flatShading: true }),
      roof: new MeshStandardMaterial({ color: PALETTE.offWhite, flatShading: true }),
      glass: new MeshStandardMaterial({ color: PALETTE.ice, emissive: PALETTE.ice, emissiveIntensity: 0.5, flatShading: true }),
      nose: new MeshStandardMaterial({ color: PALETTE.coral, flatShading: true }),
    }),
    [],
  );
  useEffect(() => () => { win.dispose(); body.dispose(); Object.values(mats).forEach((m) => m.dispose()); }, [win, body, mats]);
  useEffect(() => { if (car.current) place(car.current, reduced ? 0.6 : 0); }, [reduced]);
  useFrame((state) => { if (car.current && !reduced) place(car.current, state.clock.elapsedTime * SPEED); });
  return (
    <group ref={car}>
      <mesh geometry={body} material={mats.body} />
      <mesh material={mats.roof} position={[0, 0.08, 0]}><boxGeometry args={[0.5, 0.04, 0.2]} /></mesh>
      {WINDOWS.map((x) => <mesh key={x} geometry={win} material={mats.glass} position={[x, 0.02, 0]} />)}
      <mesh material={mats.nose} position={[0.36, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.1, 0.14, 4]} /></mesh>
    </group>
  );
}
