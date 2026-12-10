"use client";

import { usePanel } from "@/context/PanelContext";
import WindowPanel from "./WindowPanel";
import { profile } from "../../content/profile";

const links = [
  ["GitHub", profile.links.github],
  ["LinkedIn", profile.links.linkedin],
  ["Email", profile.links.email ? `mailto:${profile.links.email}` : null],
] as const;

export default function ContactButton() {
  const { open, show, close } = usePanel("contact");

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="absolute left-4 top-[8.5rem] z-30 rounded-full border border-[var(--accent)] bg-black/30 px-3 py-1.5 font-mono text-xs max-[479px]:px-2.5 max-[479px]:text-[11px] max-[479px]:left-[12.5rem] max-[479px]:top-14 text-[var(--accent)] shadow-[0_0_14px_color-mix(in_srgb,var(--accent)_27%,transparent)] backdrop-blur transition hover:-translate-y-px hover:bg-[var(--accent)]/15 motion-reduce:transition-none sm:left-auto sm:right-[25.6rem] sm:top-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      >
        <span aria-hidden>◆ </span>contact
      </button>
      {open && (
        <WindowPanel path="~/contact" onClose={close}>
          <ul className="space-y-2">
            {links.map(([label, href]) =>
              href ? (
                <li key={label}>
                  <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-[var(--accent)] underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
                    {label}
                  </a>
                </li>
              ) : null,
            )}
          </ul>
        </WindowPanel>
      )}
    </>
  );
}
