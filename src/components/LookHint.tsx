"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// After 6 s with no pointer move, a small hint fades in; the first pointer move fades it out for good. Not rendered under reduced motion.
export default function LookHint() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => setShow(true), 6000);
    const onMove = () => {
      window.clearTimeout(timer);
      setShow(false);
    };
    window.addEventListener("pointermove", onMove, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);
  if (reduced) return null;
  return (
    <p aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-full mb-1 z-20 text-center font-mono text-xs text-[var(--accent)] transition-opacity duration-700 ${show ? "opacity-80" : "opacity-0"}`}>
      move to look around
    </p>
  );
}
