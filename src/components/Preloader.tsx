"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { markRevealing, useSceneReady } from "@/lib/sceneReady";
import PreloaderCaption from "./PreloaderCaption";

// Loading overlay: the 3D intro (LoaderIsland, in the scene) plays behind it; this adds the caption and a progress line, then hands over once loading reaches 100%. Sound stays off.
export default function Preloader() {
  const { progress, total } = useProgress();
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const percent = Math.round(progress);
  const ready = useSceneReady();
  const loaded = total > 0 ? percent >= 100 : ready;
  const reduced = useReducedMotion();
  const [waited, setWaited] = useState(false);

  // Keep the intro up long enough to be seen: 3 s, or 0.8 s when motion is reduced.
  useEffect(() => {
    const t = setTimeout(() => setWaited(true), reduced ? 800 : 3000);
    return () => clearTimeout(t);
  }, [reduced]);

  // Latch completion so the overlay never reappears; finish on the Canvas being ready when no assets load, and time out if neither happens.
  useEffect(() => {
    if (!waited) return;
    const t = setTimeout(() => setDone(true), loaded ? 0 : 4000);
    return () => clearTimeout(t);
  }, [loaded, waited]);

  useEffect(() => {
    if (!done) return;
    markRevealing();
    document.documentElement.dataset.ready = "1"; // lets the pills, title and links fade in (CSS .chrome)
  }, [done]);

  // Fallback removal in case the opacity transition never fires (reduced motion, hidden tab).
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setGone(true), 1500);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;
  return (
    <div
      role="status"
      onTransitionEnd={(e) => {
        if (done && e.target === e.currentTarget && e.propertyName === "opacity") setGone(true);
      }}
      className={`pointer-events-none absolute inset-0 z-[25] transition-opacity duration-[600ms] ${done ? "opacity-0" : "opacity-100"}`}
    >
      <PreloaderCaption />
      <div aria-hidden className="absolute inset-x-0 bottom-9 mx-auto h-px w-40 bg-[var(--accent)]/20">
        <div className="h-full bg-[var(--accent)] transition-[width] duration-300" style={{ width: `${loaded ? 100 : percent}%` }} />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
