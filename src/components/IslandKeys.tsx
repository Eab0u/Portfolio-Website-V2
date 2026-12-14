"use client";

import { useEffect } from "react";
import { focusedIdNow, step } from "@/lib/focus";
import { dive } from "@/lib/arenaXf";
import type { PlayId } from "@/lib/play";
import { isPlaying } from "@/lib/play";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Left and right arrows step between islands along the tour; the back button returns to the hub. Renders nothing.
export default function IslandKeys() {
  const reduced = useReducedMotion();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (isPlaying() || e.repeat || e.altKey || e.ctrlKey || e.metaKey || t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || document.querySelector('[role="dialog"]')) return;
      if (e.key === "Enter" && !/^(BUTTON|A)$/.test(t.tagName) && document.documentElement.dataset.ready) dive((focusedIdNow() ?? "hub") as PlayId, reduced);
      else if (e.key === "ArrowRight" || e.code === "KeyE") step(1, reduced);
      else if (e.key === "ArrowLeft" || e.code === "KeyQ") step(-1, reduced);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reduced]);
  return null;
}
