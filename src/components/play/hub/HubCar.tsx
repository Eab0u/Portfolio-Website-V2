"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { car, resetCar } from "@/lib/drive";
import { ARENA_R, player } from "@/lib/play";
import { PALETTE } from "@/lib/palette";
import { useSpot } from "./useSpot";
import Tag from "./Tag";

const M = ({ c, e = 0 }: { c: string; e?: number }) => <meshStandardMaterial color={c} emissive={c} emissiveIntensity={e} flatShading />;

// A small, original low-poly runabout. Use it to climb in and drive around the hub, use it again to climb out.
export default function HubCar() {
  const g = useRef<Group>(null);
  const wheels = useRef<Group>(null);
  useEffect(() => {
    resetCar();
    return resetCar;
  }, []);
  useSpot({
    id: "car",
    get x() {
      return car.x;
    },
    get z() {
      return car.z;
    },
    r: 1.6,
    get label() {
      return car.driving ? "Get out of the car" : "Get in the car";
    },
    onUse: () => {
      if (!car.driving) {
        car.driving = true;
        return;
      }
      car.driving = false;
      car.speed = 0;
      player.x = car.x + Math.cos(car.heading) * 1.1; // step out on the right side
      player.z = car.z - Math.sin(car.heading) * 1.1;
      const r = Math.hypot(player.x, player.z);
      if (r > ARENA_R - 0.4) {
        player.x *= (ARENA_R - 0.4) / r;
        player.z *= (ARENA_R - 0.4) / r;
      }
    },
  });
  useFrame((state, dt) => {
    const o = g.current;
    if (!o) return;
    o.position.set(car.x, 0, car.z);
    o.rotation.y = car.heading;
    if (wheels.current) wheels.current.children.forEach((w) => (w.rotation.x += car.speed * dt * 3));
    void state;
  });
  return (
    <group ref={g}>
      <mesh position={[0, 0.38, 0]}>
        <boxGeometry args={[0.9, 0.32, 1.7]} />
        <M c={PALETTE.racing} />
      </mesh>
      <mesh position={[0, 0.39, 0]}>
        <boxGeometry args={[0.94, 0.08, 1.2]} />
        <M c={PALETTE.garnet} />
      </mesh>
      <mesh position={[0, 0.66, -0.1]}>
        <boxGeometry args={[0.76, 0.26, 0.85]} />
        <M c={PALETTE.sun} />
      </mesh>
      <mesh position={[0, 0.68, 0.34]} rotation={[0.5, 0, 0]}>
        <boxGeometry args={[0.7, 0.04, 0.45]} />
        <M c={PALETTE.ice} e={0.4} />
      </mesh>
      <mesh position={[0.3, 0.42, 0.88]}>
        <boxGeometry args={[0.2, 0.12, 0.06]} />
        <M c={PALETTE.sun} e={1.2} />
      </mesh>
      <mesh position={[-0.3, 0.42, 0.88]}>
        <boxGeometry args={[0.2, 0.12, 0.06]} />
        <M c={PALETTE.sun} e={1.2} />
      </mesh>
      <group ref={wheels}>
        {[[0.5, 0.55], [-0.5, 0.55], [0.5, -0.55], [-0.5, -0.55]].map(([x, z], i) => (
          <group key={i} position={[x, 0.2, z]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.2, 0.2, 0.16, 7]} />
              <M c="#1a1f3a" />
            </mesh>
            <mesh position={[x > 0 ? 0.09 : -0.09, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.11, 0.11, 0.04, 6]} />
              <M c={PALETTE.ice} e={0.5} />
            </mesh>
          </group>
        ))}
      </group>
      <Tag y={1.4}>Drive</Tag>
    </group>
  );
}
