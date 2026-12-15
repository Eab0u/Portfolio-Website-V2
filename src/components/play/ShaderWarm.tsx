"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import ModelErrorBoundary from "../ModelErrorBoundary";
import { ASSETS } from "@/lib/arenaAssets";
import { isPlaying } from "@/lib/play";

const FILES = Array.from(new Set(["/models/traveler.glb", ...Object.values(ASSETS).flat()]));

function Batch({ file, done }: { file: string; done: () => void }) {
  const { scene } = useGLTF(file);
  const gl = useThree((s) => s.gl);
  const root = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const model = useMemo(() => scene.clone(true), [scene]);
  useEffect(() => {
    // The model is in the scene (far below the view) while the shaders compile, so the first dive does not stall on them.
    if (!isPlaying()) gl.compile(root, camera); // never during a dive or a walk
    const t = setTimeout(done, 400);
    return () => clearTimeout(t);
  }, [gl, root, camera, done]);
  return <primitive object={model} position={[0, -500, 0]} />;
}

// Compiles the shader programs for every island model once, one file at a time, while the visitor is still on the map.
export default function ShaderWarm() {
  const [i, setI] = useState(-1);
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;
    const t = setTimeout(() => setI(0), 9000);
    return () => clearTimeout(t);
  }, []);
  const next = useCallback(() => setI((n) => n + 1), []);
  if (i < 0 || i >= FILES.length) return null;
  return (
    <ModelErrorBoundary>
      <Suspense fallback={null}>
        <Batch key={FILES[i]} file={FILES[i]} done={next} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
