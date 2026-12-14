"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { OPEN_PANEL } from "@/lib/panelBus";

interface PanelValue {
  active: string | null;
  setActive: (id: string | null) => void;
}

const Ctx = createContext<PanelValue>({ active: null, setActive: () => {} });

// Tracks which window is open so only one WindowPanel shows at a time.
export function PanelProvider({ children }: { children: React.ReactNode }) {
  const [active, set] = useState<string | null>(null);
  const setActive = useCallback((id: string | null) => set(id), []);
  useEffect(() => {
    const open = (e: Event) => set((e as CustomEvent<string>).detail);
    window.addEventListener(OPEN_PANEL, open);
    return () => window.removeEventListener(OPEN_PANEL, open);
  }, []);
  const value = useMemo(() => ({ active, setActive }), [active, setActive]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePanel(id: string) {
  const { active, setActive } = useContext(Ctx);
  const show = useCallback(() => setActive(id), [setActive, id]);
  const close = useCallback(() => setActive(null), [setActive]);
  return { open: active === id, show, close };
}
