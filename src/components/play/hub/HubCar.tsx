"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import ModelErrorBoundary from "../../ModelErrorBoundary";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { car, resetCar } from "@/lib/drive";
import { ARENA_R, player } from "@/lib/play";
import { useSpot } from "./useSpot";
import Tag from "./Tag";

useGLTF.preload("/models/race-car.glb");

// The modeled car. Its nose points along +x, so it is turned a quarter to face +z.
function CarBody() {
  const { scene } = useGLTF("/models/race-car.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} position={[0, 0.28, 0]} rotation={[0, -Math.PI / 2, 0]} scale={0.42} />;
}

// A small, original low-poly runabout. Use it to climb in and drive around the hub, use it again to climb out.
export default function HubCar() {
  const g = useRef<Group>(null);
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
  useFrame(() => {
    const o = g.current;
    if (!o) return;
    o.position.set(car.x, 0, car.z);
    o.rotation.y = car.heading;
  });
  return (
    <group ref={g}>
      <ModelErrorBoundary>
        <Suspense fallback={null}>
          <CarBody />
        </Suspense>
      </ModelErrorBoundary>
      <Tag y={1.4}>Drive</Tag>
    </group>
  );
}
