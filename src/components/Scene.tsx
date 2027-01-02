"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { refocus } from "@/lib/focus";
import { isPlaying, usePlay } from "@/lib/play";
import PlayWorld from "./play/PlayWorld";
import ShaderWarm from "./play/ShaderWarm";
import LoaderIsland from "./scene/LoaderIsland";
import RevealGroup from "./scene/RevealGroup";
import IslandHit from "./scene/IslandHit";
import { Canvas, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer, Outline, Selection, Vignette } from "@react-three/postprocessing";
import { usePageVisible } from "@/hooks/usePageVisible";
import { useSettings } from "@/context/SettingsContext";
import { PALETTE } from "@/lib/palette";
import { SKY } from "@/lib/sky";
import { markSceneReady } from "@/lib/sceneReady";
import CloudLayer from "./CloudLayer";
import FootballIsland from "./FootballIsland";
import HubHover from "./scene/HubHover";
import CrystalBeam from "./scene/CrystalBeam";
import BeamMotes from "./scene/BeamMotes";
import RelicBeam from "./scene/RelicBeam";
import FarRuins from "./scene/FarRuins";
import BeamRelic from "./scene/BeamRelic";
import BeamFootprint from "./scene/BeamFootprint";
import HeroCrystal from "./scene/HeroCrystal";
import HubDust from "./scene/HubDust";
import CameraRig from "./scene/CameraRig";
import HubCineCamera from "./scene/HubCineCamera";
import Island from "./scene/Island";
import ModelErrorBoundary from "./ModelErrorBoundary";
import IslandLabels from "./IslandLabels";
import IslandRing from "./IslandRing";
import MarketIsland from "./MarketIsland";
import PointerLight from "./PointerLight";
import Particles from "./Particles";
import RacingIsland from "./RacingIsland";
import RacingStreaks from "./scene/RacingStreaks";
import Stars from "./Stars";
import Sun from "./Sun";
import TramLoop from "./TramLoop";
import VolleyballIsland from "./VolleyballIsland";

// Portrait screens (aspect under 0.7) pull the satellite islands toward the hub so none is cropped. The scale falls
// with the aspect to the power 2.5 (the view narrows and the islands also sit nearer the camera), never below 0.32.
const NARROW_ASPECT = 0.7;
const MIN_SATELLITE_SCALE = 0.32;
function Satellites({ children }: { children: ReactNode }) {
  const { width, height } = useThree((s) => s.size);
  const k = Math.min(1, Math.max(MIN_SATELLITE_SCALE, (width / height / NARROW_ASPECT) ** 2.5));
  const playing = usePlay() !== null;
  useEffect(() => refocus(), [k, playing]); // also re-aims the camera when the overview comes back from play mode
  return <group scale={k}>{children}</group>;
}

// A failed model hides only its own subtree, so the crystal, hub island and ring survive.
function Guarded({ children }: { children: ReactNode }) {
  return (
    <ModelErrorBoundary>
      <Suspense fallback={null}>{children}</Suspense>
    </ModelErrorBoundary>
  );
}

export default function Scene() {
  const visible = usePageVisible();
  const { quality } = useSettings();
  // Quality tiers, stepped down only when the frame rate really struggles (under 30 fps on average): 0 full effects at up to
  // 1.5x resolution, 1 smaller resolution cap and no outline, 2 plain rendering at 1x. Touch devices start at tier 1.
  const [coarse] = useState(() => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches);
  const [tier, setTier] = useState(coarse ? 1 : 0);
  const floor = coarse ? 1 : 0;
  const t0 = useRef(0);
  useEffect(() => { t0.current = Date.now(); }, []);
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0, 7.5], fov: 50 }}
      dpr={quality === "low" || tier >= 2 ? 1 : tier === 1 ? [1, 1.25] : [1, 1.5]}
      onCreated={markSceneReady}
      style={{ background: SKY }}
    >
      <Selection>
      <fog attach="fog" args={[PALETTE.navy, 7, 16]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 2]} intensity={2} />
      <directionalLight position={[-4, -1, -3]} intensity={1.2} color={PALETTE.ice} />
      <PerformanceMonitor
        bounds={() => [30, 58]}
        flipflops={3}
        onDecline={() => { if (!isPlaying() && Date.now() - t0.current > 6000) setTier((t) => Math.min(2, t + 1)); }}
        onIncline={() => { if (!isPlaying()) setTier((t) => Math.max(floor, t - 1)); }}
        onFallback={() => { if (!isPlaying()) setTier(2); }}
      />
      <CameraRig />
      <PointerLight />
      <Stars />
      <Particles />
      <PlayWorld />
      <ShaderWarm />
      {/* The overview is parked far below (not unmounted) while walking: no teardown hitches, and its click targets stay out of the way. */}
      <LoaderIsland />
      <RevealGroup>
      <group position={[0, 0.6, 0]}>
        <ModelErrorBoundary>
          <Suspense fallback={null}>
            <IslandHit id="hub">
              <HubHover>
                <HeroCrystal />
                <CrystalBeam />
                <BeamMotes />
                <Island>
                  <Guarded>
                    <HubCineCamera />
                  </Guarded>
                </Island>
              </HubHover>
            </IslandHit>
            <HubDust />
            <Guarded>
              <RelicBeam />
            </Guarded>
            <Guarded>
              <BeamFootprint />
            </Guarded>
            <Guarded>
              <BeamRelic />
            </Guarded>
            <Guarded>
              <FarRuins />
            </Guarded>
            <Satellites>
              <IslandRing />
              <IslandLabels />
              <Guarded>
                <IslandHit id="volleyball">
                  <VolleyballIsland />
                </IslandHit>
              </Guarded>
              <Guarded>
                <IslandHit id="racing">
                  <RacingIsland />
                </IslandHit>
              </Guarded>
              <RacingStreaks />
              <Guarded>
                <IslandHit id="football">
                  <FootballIsland />
                </IslandHit>
              </Guarded>
              <Guarded>
                <IslandHit id="market">
                  <MarketIsland />
                </IslandHit>
              </Guarded>
            </Satellites>
            <Sun />
            <Guarded>
              <TramLoop />
            </Guarded>
            <Guarded>
              <CloudLayer />
            </Guarded>
          </Suspense>
        </ModelErrorBoundary>
      </group>
      </RevealGroup>
      {quality !== "low" && tier < 2 && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.35} luminanceThreshold={0.85} luminanceSmoothing={0.2} mipmapBlur />
          <Vignette eskil={false} offset={0.25} darkness={0.55} />
          {tier === 0 ? <Outline blur edgeStrength={5} width={700} visibleEdgeColor={0xffffff} hiddenEdgeColor={0xffffff} /> : <></>}
        </EffectComposer>
      )}
      </Selection>
    </Canvas>
  );
}
