"use client";

import { useLayoutEffect, useRef } from "react";
import { exitPlay, playReady, usePlay } from "@/lib/play";
import { useNearSpot } from "@/lib/interact";
import { NAMES } from "@/lib/islands";
import { clearKeys, consumeAction, onKeyDown, onKeyUp, pressAction, stick } from "@/lib/controls";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STICK_R = 44; // px of thumb travel

// Touch stick: drag inside the pad to walk.
function Stick() {
  const knob = useRef<HTMLDivElement>(null);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const set = (dx: number, dy: number) => {
    const l = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, l / STICK_R);
    stick.x = (dx / l) * k;
    stick.y = (dy / l) * k;
    if (knob.current) knob.current.style.transform = `translate(${stick.x * STICK_R}px, ${stick.y * STICK_R}px)`;
  };
  const release = () => {
    origin.current = null;
    set(0, 0);
  };
  return (
    <div
      aria-hidden
      className="absolute bottom-10 left-6 z-30 h-28 w-28 touch-none rounded-full border border-[var(--accent)]/40 bg-black/25 backdrop-blur [@media(hover:hover)]:hidden"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        const r = e.currentTarget.getBoundingClientRect();
        origin.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        set(e.clientX - origin.current.x, e.clientY - origin.current.y);
      }}
      onPointerMove={(e) => origin.current && set(e.clientX - origin.current.x, e.clientY - origin.current.y)}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
    >
      <div ref={knob} className="absolute left-1/2 top-1/2 -ml-6 -mt-6 h-12 w-12 rounded-full bg-[var(--accent)]/50" />
    </div>
  );
}

// The only HTML shown on an island: the island name with a quiet hint, the use prompt, and touch controls. No buttons on desktop.
export default function PlayLayer() {
  const id = usePlay();
  const reduced = useReducedMotion();
  const spot = useNearSpot();
  useLayoutEffect(() => {
    if (!id) return;
    consumeAction(); // drop any press left over from the map
    document.documentElement.dataset.play = "1"; // hides the overview chrome (CSS .chrome) while on an island
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector('[role="dialog"]')) exitPlay(reduced);
    };
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 30 && !e.ctrlKey && playReady() && !document.querySelector('[role="dialog"]')) exitPlay(reduced); // scroll out to zoom back to the map
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("keydown", onEsc);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("blur", clearKeys);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("keydown", onEsc);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("blur", clearKeys);
      clearKeys();
      delete document.documentElement.dataset.play;
    };
  }, [id, reduced]);
  if (!id) return null;
  return (
    <div className="[animation:chrome-in_700ms_ease_1.5s_backwards] motion-reduce:animate-none">
      <p role="status" className="pointer-events-none absolute inset-x-0 top-4 z-30 text-center font-mono text-xs text-[var(--accent)] [text-shadow:0_0_6px_#000]">
        {NAMES[id]}
        <span className="hidden opacity-60 [@media(hover:hover)]:inline"> · Esc or scroll out for the map</span>
      </p>
      <p className="pointer-events-none absolute inset-x-0 bottom-4 z-30 hidden text-center font-mono text-[11px] opacity-60 [@media(hover:hover)]:block">WASD or arrows to move, drag or Q and E to turn, Shift to run</p>
      {spot.spot && !spot.spot.auto && (
        <p role="status" className="pointer-events-none absolute inset-x-0 bottom-14 z-30 text-center font-mono text-xs text-[var(--accent)] [text-shadow:0_0_6px_#000]">
          <kbd className="rounded border border-[var(--accent)]/60 px-1.5 [@media(hover:none)]:hidden">Space</kbd>
          <span className="[@media(hover:none)]:hidden"> </span>
          {spot.label}
        </p>
      )}
      <button
        type="button"
        aria-label="Back to the map"
        onClick={() => exitPlay(reduced)}
        className="absolute left-4 top-4 z-30 hidden h-10 w-10 rounded-full border border-[var(--accent)]/60 bg-black/30 font-mono text-[var(--accent)] backdrop-blur [@media(hover:none)]:block"
      >
        ×
      </button>
      <Stick />
      <button
        type="button"
        aria-label="Action"
        onClick={pressAction}
        className="absolute bottom-12 right-6 z-30 h-16 w-16 touch-none rounded-full border border-[var(--accent)]/60 bg-[var(--accent)]/20 font-mono text-xs text-[var(--accent)] backdrop-blur [@media(hover:hover)]:hidden"
      >
        Go
      </button>
    </div>
  );
}
