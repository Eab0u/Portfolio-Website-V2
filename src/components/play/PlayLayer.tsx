"use client";

import { useLayoutEffect, useRef } from "react";
import { exitPlay, usePlay, useVeil, withVeil } from "@/lib/play";
import { NAMES } from "@/lib/islands";
import { clearKeys, onKeyDown, onKeyUp, pressAction, stick } from "@/lib/controls";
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

// The only HTML shown while walking on an island: the island name, how to leave, the touch stick, and the cut veil.
export default function PlayLayer() {
  const id = usePlay();
  const veil = useVeil();
  const reduced = useReducedMotion();
  const leave = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (!id) return;
    document.documentElement.dataset.play = "1"; // hides the overview chrome (CSS .chrome) while walking
    leave.current?.focus();
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector('[role="dialog"]')) withVeil(exitPlay, reduced);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("keydown", onEsc);
    window.addEventListener("blur", clearKeys);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("keydown", onEsc);
      window.removeEventListener("blur", clearKeys);
      clearKeys();
      delete document.documentElement.dataset.play;
      setTimeout(() => document.querySelector<HTMLElement>("[data-enter-island]")?.focus(), 60);
    };
  }, [id, reduced]);
  return (
    <>
      <div aria-hidden className={`pointer-events-none absolute inset-0 z-[60] bg-black transition-opacity duration-300 motion-reduce:transition-none ${veil ? "opacity-100" : "opacity-0"}`} />
      {id && (
        <>
          <div className="absolute left-1/2 top-4 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[var(--accent)]/50 bg-black/30 px-3 py-1.5 font-mono text-xs text-[var(--accent)] backdrop-blur">
            <span role="status">{NAMES[id]}</span>
            <button ref={leave} type="button" onClick={() => withVeil(exitPlay, reduced)} className="underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
              Leave (Esc)
            </button>
          </div>
          <p className="pointer-events-none absolute inset-x-0 bottom-4 z-30 hidden text-center font-mono text-[11px] opacity-60 [@media(hover:hover)]:block">WASD or arrows to move, drag or Q and E to turn, Shift to run</p>
          <Stick />
          <button
            type="button"
            aria-label="Action"
            onClick={pressAction}
            className="absolute bottom-12 right-6 z-30 h-16 w-16 touch-none rounded-full border border-[var(--accent)]/60 bg-[var(--accent)]/20 font-mono text-xs text-[var(--accent)] backdrop-blur [@media(hover:hover)]:hidden"
          >
            Go
          </button>
        </>
      )}
    </>
  );
}
