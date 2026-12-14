"use client";

import { Html } from "@react-three/drei";

// A small floating name chip over a hub object.
export default function Tag({ y, children }: { y: number; children: string }) {
  return (
    <Html position={[0, y, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
      <span className="whitespace-nowrap rounded-full border border-[var(--accent)]/60 bg-black/40 px-2 py-0.5 font-mono text-[11px] text-[var(--accent)] backdrop-blur">{children}</span>
    </Html>
  );
}
