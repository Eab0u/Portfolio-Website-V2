"use client";

import { usePanel } from "@/context/PanelContext";
import WindowPanel from "./WindowPanel";
import { profile } from "../../content/profile";
import { experience } from "../../content/experience";

const skillRows = [
  ["Languages", profile.skills.languages],
  ["Spoken", profile.skills.spoken],
  ["Tools", profile.skills.tools],
] as const;

export default function AboutButton() {
  const { open, show, close } = usePanel("about");

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="absolute left-4 top-24 z-30 rounded-full border border-[var(--accent)] bg-black/30 px-3 py-1.5 font-mono text-xs max-[479px]:px-2.5 max-[479px]:text-[11px] max-[479px]:left-[7.5rem] max-[479px]:top-14 text-[var(--accent)] shadow-[0_0_14px_color-mix(in_srgb,var(--accent)_27%,transparent)] backdrop-blur transition hover:-translate-y-px hover:bg-[var(--accent)]/15 motion-reduce:transition-none sm:left-auto sm:right-80 sm:top-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      >
        <span aria-hidden>◆ </span>about
      </button>
      {open && (
        <WindowPanel path="~/about" onClose={close}>
          <div className="space-y-3">
            {profile.bio.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <dl className="space-y-1 font-mono text-xs">
              {skillRows.map(([label, items]) => (
                <div key={label}>
                  <dt className="inline text-[var(--accent)]">{label}: </dt>
                  <dd className="inline opacity-80">{items.join(" · ")}</dd>
                </div>
              ))}
              <div>
                <dt className="inline text-[var(--accent)]">Interests: </dt>
                <dd className="inline opacity-80">{profile.interests.join(" · ")}</dd>
              </div>
            </dl>
            <h2 className="mt-4 border-t border-white/10 pt-3 font-mono text-sm text-[var(--accent)]">Experience</h2>
            <ul className="space-y-2">
              {experience.map((e) => (
                <li key={`${e.org}-${e.title}`}>
                  <p className="font-medium">{e.title}</p>
                  <p className="text-xs opacity-70">
                    {e.org}{e.place ? `, ${e.place}` : ""} · {e.start ? `${e.start} to ` : ""}
                    {e.end}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </WindowPanel>
      )}
    </>
  );
}
