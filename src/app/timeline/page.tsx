import Image from "next/image";
import Link from "next/link";
import CareerStrip from "@/components/CareerStrip";
import TimelineWorld from "@/components/timeline/TimelineWorldClient";
import FloatingShards from "@/components/FloatingShards";
import { PALETTE } from "@/lib/palette";
import { SKY } from "@/lib/sky";
import snapshots from "../../../public/snapshots/index.json";

export const metadata = { title: "Timeline" };

// One card per weekly snapshot, newest first, read from public/snapshots/index.json.
// A week number with no snapshot (a skipped job) gets a placeholder card, so gaps are visible.
const SORTED = [...snapshots].sort((a, b) => b.week - a.week);
const WEEKS = SORTED.length
  ? Array.from({ length: SORTED[0].week - SORTED[SORTED.length - 1].week + 1 }, (_, i) => {
      const week = SORTED[0].week - i;
      return SORTED.find((w) => w.week === week) ?? { week, missing: true as const };
    })
  : [];

export default function Timeline() {
  return (
    <main id="main" style={{ background: SKY }} className="relative isolate flex min-h-dvh flex-col items-center gap-6 px-6 py-10 text-center">
      <FloatingShards />
      <h1 className="text-3xl font-semibold tracking-tight">Timeline</h1>
      <p className="text-sm opacity-70">The road so far, one weekly snapshot at a time.</p>
      <TimelineWorld shots={SORTED.map((w) => ({ week: w.week, image: w.image }))} />
      <CareerStrip />
      {WEEKS.length === 0 && <p className="text-sm opacity-70">No weekly snapshot yet. The first one lands soon.</p>}
      <ul className="grid w-full max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WEEKS.map((w) =>
          "missing" in w ? (
            <li key={w.week} className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-xl border border-[var(--accent)]/40 bg-black/30 p-6 font-mono text-xs text-[var(--accent)] backdrop-blur">
              <svg aria-hidden width="28" height="34" viewBox="0 0 28 34" className="opacity-40">
                <polygon points="14,0 28,12 14,34 0,12" fill={PALETTE.ice} />
                <polygon points="14,0 28,12 14,14 0,12" fill={PALETTE.offWhite} opacity="0.35" />
              </svg>
              Week {w.week} · the camera was off
            </li>
          ) : (
            <li key={w.week} className="overflow-hidden rounded-xl border border-[var(--accent)]/40 bg-black/30 text-left backdrop-blur">
              <Image src={w.image} alt={`The world in week ${w.week}`} width={1440} height={900} sizes="(min-width: 1024px) 352px, (min-width: 640px) 45vw, 100vw" className="h-auto w-full" />
              <p className="px-3 py-2 font-mono text-xs text-[var(--accent)]">
                Week {w.week} · {w.date} · {w.commits} commits
              </p>
              <p className="px-3 pb-1 font-mono text-xs">
                <span style={{ color: PALETTE.mint }}>+{w.added.toLocaleString("en-US")}</span>{" "}
                <span style={{ color: PALETTE.coral }}>-{w.removed.toLocaleString("en-US")}</span>
                <span className="opacity-60"> lines</span>
              </p>
              {w.caption && <p className="truncate px-3 pb-3 text-xs opacity-80">{w.caption}</p>}
            </li>
          ),
        )}
      </ul>
      <Link href="/" className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--bg)] transition hover:-translate-y-px hover:brightness-110 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fg)]">
        Back to the world
      </Link>
    </main>
  );
}
