import { experience } from "../../content/experience";

// A compact career strip from content/experience.ts, in listed order. It tucks up into the empty, transparent band under
// the 3D carousel (the cards float over it, nothing painted is covered) and fades at the right edge so cards do not clip hard.
// The mask sits on a wrapper so the scroller's focus ring (drawn inside) is not masked.
export default function CareerStrip() {
  return (
    <div className="relative -mt-[100px] w-full max-w-4xl [mask-image:linear-gradient(to_right,#000_calc(100%-40px),transparent)]">
    <ol aria-label="Career" tabIndex={0} className="flex gap-3 overflow-x-auto pb-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--violet)]">
      {experience.map((e) => (
        <li key={`${e.org}-${e.title}`} className="w-56 shrink-0 rounded-xl border border-[var(--violet)]/50 bg-black/30 px-3 py-2 backdrop-blur">
          <p className="font-mono text-[11px] text-[var(--violet)]">
            {e.start ? `${e.start} to ` : ""}
            {e.end}
          </p>
          <p className="mt-1 text-sm font-medium">{e.title}</p>
          <p className="text-xs opacity-70">{e.org}</p>
        </li>
      ))}
    </ol>
    </div>
  );
}
