import { useEffect, useRef } from "react";
import { registerSpot, type Spot } from "@/lib/interact";

// Registers a use spot while the component is mounted. Keeps the latest onUse and label without re-registering.
export function useSpot(spot: Spot) {
  const ref = useRef(spot);
  useEffect(() => {
    ref.current = spot;
  });
  useEffect(() => {
    const live: Spot = {
      ...spot,
      get x() {
        return ref.current.x;
      },
      get z() {
        return ref.current.z;
      },
      get label() {
        return ref.current.label;
      },
      onUse: () => ref.current.onUse(),
    };
    return registerSpot(live);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spot.id, spot.r, spot.auto]);
}
