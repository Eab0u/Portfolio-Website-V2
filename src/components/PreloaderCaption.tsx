"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const LINES = ["waking the islands", "lighting the lanterns", "laying the tram rails"];

// One mono line near the bottom that cycles every 0.8 s. Under reduced motion it stays on the first line.
export default function PreloaderCaption() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % LINES.length), 800);
    return () => window.clearInterval(t);
  }, [reduced]);
  return (
    <p aria-hidden className="absolute inset-x-0 bottom-14 text-center font-mono text-xs text-[var(--accent)] opacity-90 [text-shadow:0_0_6px_#000,0_0_14px_#000]">
      {LINES[reduced ? 0 : i]}
    </p>
  );
}
