import type { PlayId } from "@/lib/play";
import { PALETTE } from "@/lib/palette";

// Colors per island: three grass-like shades (light, mid, dark), a center accent, the lip, rim studs and rock.
export const THEME: Record<PlayId, { shades: string[]; center: string; lip: string; rim: string; rock: string; rock2: string }> = {
  hub: { shades: ["#52f0a0", "#3ddc84", "#2fbf72"], center: "#f2c98a", lip: PALETTE.sand, rim: PALETTE.ice, rock: PALETTE.violet, rock2: "#2a2350" },
  racing: { shades: ["#6a72b8", "#565ea0", "#454a86"], center: "#ff5a68", lip: "#ff8a5c", rim: PALETTE.racing, rock: PALETTE.violet, rock2: "#2a2350" },
  football: { shades: ["#52f0a0", "#3ddc84", "#2fbf72"], center: "#18c7d8", lip: PALETTE.sand, rim: PALETTE.blue, rock: PALETTE.violet, rock2: "#2a2350" },
  volleyball: { shades: ["#ffe0a8", "#f2c98a", "#e3b273"], center: "#ffd23f", lip: PALETTE.coral, rim: PALETTE.sun, rock: "#c0589b", rock2: "#3a2350" },
  market: { shades: ["#ff7f66", "#ff6b57", "#e0504d"], center: "#ffd23f", lip: PALETTE.sand, rim: PALETTE.sun, rock: PALETTE.violet, rock2: "#3a1f50" },
};
