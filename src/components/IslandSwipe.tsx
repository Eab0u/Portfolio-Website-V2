"use client";

import { useEffect } from "react";
import { step } from "@/lib/focus";
import { isPlaying } from "@/lib/play";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const MIN_DX = 60; // px of horizontal travel that counts as a swipe

// A horizontal swipe steps between islands (swipe left for the next one on the right). Renders nothing.
export default function IslandSwipe() {
  const reduced = useReducedMotion();
  useEffect(() => {
    let start: { x: number; y: number } | null = null;
    const onStart = (e: TouchEvent) => {
      const t = e.touches[0];
      start = e.touches.length === 1 && !(e.target as Element).closest("button, a, [role='dialog']") ? { x: t.clientX, y: t.clientY } : null;
    };
    const onEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      if (start && !isPlaying() && !document.querySelector('[role="dialog"]')) {
        const dx = t.clientX - start.x;
        if (Math.abs(dx) > MIN_DX && Math.abs(dx) > 2 * Math.abs(t.clientY - start.y)) step(dx < 0 ? 1 : -1, reduced);
      }
      start = null;
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [reduced]);
  return null;
}
