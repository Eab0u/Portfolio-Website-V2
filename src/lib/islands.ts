// The named stops of the world, in the local space of the satellite group (island base positions).
// `lift` raises the label above the island top.
export const STOPS = [
  { id: "racing", name: "Racing", pos: [-3.9, -1.5, 0.4], lift: 0.55 },
  { id: "football", name: "Football", pos: [-3.05, -2.2, 1.8], lift: 0.45 },
  { id: "volleyball", name: "Volleyball", pos: [3.9, -1.5, 0.4], lift: 1.0 },
  { id: "market", name: "Night market", pos: [5.3, 1.2, -1], lift: 0.7 },
] as const;

// Left to right order for arrow-key stepping; the hub sits in the middle.
export const TOUR = ["racing", "football", "hub", "volleyball", "market"] as const;

export const NAMES: Record<string, string> = { hub: "Hub", ...Object.fromEntries(STOPS.map((s) => [s.id, s.name])) };
