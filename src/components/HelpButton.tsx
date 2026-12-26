"use client";

import { usePanel } from "@/context/PanelContext";
import WindowPanel from "./WindowPanel";

const CONTROLS = [
  ["Mouse", "Move the pointer to tilt the view and light the nearby islands."],
  ["Crystal", "Click or tap the hero crystal to squash it."],
  ["Relic", "Click the small relic floating in the beam at the far left to send out a ring and change the beam color."],
  ["Market", "Hover the stalls for a snack, then click one."],
  ["Tram", "Watch the tram loop the islands, hover it for a glow and click it to stop it for a moment."],
  ["Hello", "Press the hello pill, top left, to greet in another language."],
  ["Windows", "About, contact and projects open small windows: who Rahul is, how to reach him, and what he built."],
  ["Touch", "Tap the buttons to open windows."],
  ["Keyboard", "Tab to move between buttons, Enter to open, Esc to close a window."],
];

export default function HelpButton() {
  const { open, show, close } = usePanel("help");

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="absolute right-32 top-4 z-30 rounded-full border border-[var(--accent)] bg-black/30 px-3 py-1.5 font-mono text-xs max-[479px]:px-2.5 max-[479px]:text-[11px] text-[var(--accent)] shadow-[0_0_14px_color-mix(in_srgb,var(--accent)_27%,transparent)] backdrop-blur transition hover:-translate-y-px hover:bg-[var(--accent)]/15 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      >
        <span aria-hidden>◆ </span>help
      </button>
      {open && (
        <WindowPanel path="~/controls" onClose={close}>
          <dl className="space-y-3">
            {CONTROLS.map(([name, text]) => (
              <div key={name}>
                <dt className="font-mono text-xs text-[var(--accent)]">{name}</dt>
                <dd className="opacity-80">{text}</dd>
              </div>
            ))}
          </dl>
        </WindowPanel>
      )}
    </>
  );
}
