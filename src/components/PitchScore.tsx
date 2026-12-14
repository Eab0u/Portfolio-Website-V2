"use client";

import { Html } from "@react-three/drei";
import { PALETTE } from "@/lib/palette";

// Small "Goals N" badge over the pitch, same style as the volleyball serve badge. It appears after the first kick;
// the polite live region announces each new count.
export default function PitchScore({ goals }: { goals: number }) {
  return (
    <Html position={[0, 0.09, 0]} center style={{ pointerEvents: "none", userSelect: "none" }}>
      <div aria-live="polite">
        {goals >= 1 && (
          <div
            className="whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[13px] font-semibold tracking-wide"
            style={{ background: `${PALETTE.navy}d9`, borderColor: PALETTE.mint, color: PALETTE.offWhite }}
          >
            Goals <span style={{ color: PALETTE.sun }}>{goals}</span>
          </div>
        )}
      </div>
    </Html>
  );
}
