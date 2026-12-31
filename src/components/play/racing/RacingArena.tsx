"use client";

import { Suspense, useEffect } from "react";
import ModelErrorBoundary from "../../ModelErrorBoundary";
import { useFrame } from "@react-three/fiber";
import { car, resetCar } from "@/lib/drive";
import { cam } from "@/lib/play";
import Course from "./Course";
import GrassDust from "./GrassDust";
import LightGantry from "./LightGantry";
import PitGarage from "./PitGarage";
import RaceCar from "./RaceCar";
import SpeedLines from "./SpeedLines";
import Timer from "./Timer";
import { HI, LO, START, ratio } from "./track";

// Racing: you start in the race car on the start line. Drive laps; grass and tires slow you down. Esc to leave.
export default function RacingArena() {
  useEffect(() => {
    resetCar();
    car.x = START.x;
    car.z = START.z;
    car.heading = START.heading;
    car.driving = true;
    cam.yaw = START.heading + Math.PI; // start looking down the track from behind the car
    return resetCar;
  }, []);
  useFrame((_, dt) => {
    const r = ratio(car.x, car.z);
    if (car.driving && (r > HI || r < LO)) car.speed *= Math.exp(-dt * 3.2); // off the asphalt
  });
  return (
    <group>
      <ModelErrorBoundary>
        <Suspense fallback={null}>
          <Course />
          <RaceCar />
          <PitGarage />
          <LightGantry />
        </Suspense>
      </ModelErrorBoundary>
      <GrassDust />
      <SpeedLines />
      <Timer />
    </group>
  );
}
