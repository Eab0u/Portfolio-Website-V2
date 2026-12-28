"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { car } from "@/lib/drive";
import { quarter, ratio } from "./track";

const fmt = (s: number) => `${s.toFixed(2)}s`;
const KEY = "racing-best-lap";
const loadBest = () => {
  try {
    const v = Number(localStorage.getItem(KEY));
    return v > 0 && Number.isFinite(v) ? v : 0;
  } catch {
    return 0; // storage can be blocked or empty
  }
};
const saveBest = (v: number) => {
  try {
    localStorage.setItem(KEY, String(v));
  } catch {
    // storage can be blocked; the best just will not persist
  }
};

// Counts laps: drive through the four quarters in order and cross the line. Shows the current lap, the last and the best.
export default function Timer() {
  const el = useRef<HTMLSpanElement>(null);
  const st = useRef({ expect: 1, last: 0, best: 0, laps: 0, t0: -1, shown: 0, clean: true });
  useEffect(() => {
    st.current.best = loadBest(); // the best time survives a reload
  }, []);
  useFrame((state) => {
    const s = st.current;
    const now = state.clock.elapsedTime;
    if (s.t0 < 0) {
      if (Math.abs(car.speed) < 0.5) {
        // parked: keep trying until the Html span exists, so the saved best shows before the first move
        if (s.best && el.current && now - s.shown > 0.25) {
          s.shown = now;
          el.current.textContent = `Lap 1 · best ${fmt(s.best)}`;
        }
        return; // the clock starts when you first move
      }
      s.t0 = now;
    }
    const r = ratio(car.x, car.z);
    if (r < 0.55 || r > 1.45) s.clean = false; // cut across the infield or left the track
    const q = quarter(car.x, car.z);
    if (q === s.expect) {
      if (q === 0) {
        if (s.clean) {
          s.last = now - s.t0;
          if (!s.best || s.last < s.best) {
            s.best = s.last;
            saveBest(s.best);
          }
          s.laps += 1;
        }
        s.t0 = now;
        s.clean = true;
      }
      s.expect = (s.expect + 1) % 4;
    }
    if (now - s.shown > 0.1 && el.current) {
      s.shown = now;
      el.current.textContent = `Lap ${s.laps + 1} · ${fmt(now - s.t0)}${s.laps ? ` · last ${fmt(s.last)}` : ""}${s.best ? ` · best ${fmt(s.best)}` : ""}`;
    }
  });
  return (
    <Html position={[0, 1.5, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }} fullscreen={false}>
      <span ref={el} aria-hidden className="whitespace-nowrap rounded-full border border-[var(--accent)]/60 bg-black/50 px-3 py-1 font-mono text-xs text-[var(--accent)]">Lap 1</span>
    </Html>
  );
}
