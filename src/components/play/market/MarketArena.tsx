"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Html, useGLTF } from "@react-three/drei";
import ModelErrorBoundary from "../../ModelErrorBoundary";
import { useSpot } from "../hub/useSpot";

const ITEMS = [
  { id: "mint", name: "Mint tea", x: -3.3, z: -1.6, color: "#7cf0c8" },
  { id: "sun", name: "Sun noodles", x: 0, z: -3.9, color: "#ffd23f" },
  { id: "coral", name: "Coral dumplings", x: 3.3, z: -1.6, color: "#ff6b57" },
] as const;
type ItemId = (typeof ITEMS)[number]["id"];
const nameOf = (id: ItemId | null) => ITEMS.find((i) => i.id === id)?.name ?? "nothing";
const pick = (not?: ItemId): ItemId => {
  const pool = ITEMS.filter((i) => i.id !== not);
  return pool[Math.floor(Math.random() * pool.length)].id;
};

function Clone({ file, ...p }: { file: string; position?: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  const { scene } = useGLTF(file);
  const model = useMemo(() => scene.clone(true), [scene]);
  return <primitive object={model} {...p} />;
}

// A stall's pickup pad: step on it to grab that dish.
function Stall({ item, onTake }: { item: (typeof ITEMS)[number]; onTake: (id: ItemId) => void }) {
  useSpot({ id: `m-${item.id}`, x: item.x, z: item.z + 1.1, r: 0.9, auto: true, label: `Take ${item.name}`, onUse: () => onTake(item.id) });
  const face = Math.atan2(-item.x, -item.z);
  return (
    <group position={[item.x, 0, item.z]} rotation={[0, face + Math.PI, 0]} scale={0.8}>
      <Suspense fallback={null}>
        <Clone file="/models/hub-crates.glb" />
      </Suspense>
      <Html position={[0, 2.2, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
        <span className="whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[11px] text-black" style={{ background: item.color, borderColor: item.color }}>{item.name}</span>
      </Html>
    </group>
  );
}

// Night market: grab a dish from a stall (step on its pad), carry it to the hungry customer in the middle, and keep them happy.
export default function MarketArena() {
  const [carry, setCarry] = useState<ItemId | null>(null);
  const [order, setOrder] = useState<ItemId>(() => pick());
  const [served, setServed] = useState(0);
  const [msg, setMsg] = useState("");
  const state = useRef({ carry, order });
  useEffect(() => {
    state.current = { carry, order };
  }, [carry, order]);
  useSpot({
    id: "m-customer",
    x: 0,
    z: 0.9,
    r: 1.3,
    auto: true,
    label: "Serve the customer",
    onUse: () => {
      const { carry: c, order: o } = state.current;
      if (!c) return setMsg("Grab a dish from a stall first");
      if (c === o) {
        setServed((n) => n + 1);
        setOrder(pick(o));
        setMsg("Yum! Thank you!");
      } else setMsg("That is not what I ordered");
      setCarry(null);
    },
  });
  return (
    <group>
      <ModelErrorBoundary>
        <Suspense fallback={null}>
          <group position={[0, 0, 0]}>
            <Clone file="/models/traveler.glb" scale={1.25} rotation={[0, Math.PI, 0]} />
          </group>
        </Suspense>
        {ITEMS.map((it) => (
          <Stall key={it.id} item={it} onTake={(id) => { setCarry(id); setMsg(`Got ${nameOf(id)}`); }} />
        ))}
      </ModelErrorBoundary>
      <Html position={[0, 2.5, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
        <span role="status" className="whitespace-nowrap rounded-full border border-[var(--accent)]/60 bg-black/50 px-3 py-1 font-mono text-xs text-[var(--accent)]">
          Order: {nameOf(order)} · Carrying: {nameOf(carry)} · Served {served}
          {msg ? ` · ${msg}` : ""}
        </span>
      </Html>
    </group>
  );
}
