"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePanel } from "@/context/PanelContext";
import WindowPanel from "./WindowPanel";
import { projects } from "../../content/projects";

export default function ProjectsButton() {
  const { open, show, close } = usePanel("projects");
  const [slug, setSlug] = useState<string | null>(null);
  const shut = useCallback(() => {
    setSlug(null);
    close();
  }, [close]);
  // Keep keyboard focus inside the panel when the list and detail views swap.
  const back = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const refocus = useRef(false);
  const pick = (next: string | null) => {
    refocus.current = true;
    setSlug(next);
  };
  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    (slug ? back.current : list.current?.querySelector("button"))?.focus();
  }, [slug]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSlug(null);
          show();
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="absolute right-52 top-4 z-30 rounded-full border border-[var(--accent)] bg-black/30 px-3 py-1.5 font-mono text-xs max-[479px]:px-2.5 max-[479px]:text-[11px] text-[var(--accent)] shadow-[0_0_14px_color-mix(in_srgb,var(--accent)_27%,transparent)] backdrop-blur transition hover:-translate-y-px hover:bg-[var(--accent)]/15 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      >
        <span aria-hidden>◆ </span>projects
      </button>
      {open && (
        <WindowPanel path={slug ? `~/projects/${slug}` : "~/projects"} onClose={shut}>
          {slug && (
            <button ref={back} type="button" onClick={() => pick(null)} className="mb-3 font-mono text-xs text-[var(--accent)] underline">
              back to list
            </button>
          )}
          <ul ref={list} className="space-y-4">
            {projects.filter((p) => !slug || p.slug === slug).map((p) => (
              <li key={p.slug}>
                {slug ? (
                  <p className="font-medium">{p.title}</p>
                ) : (
                  <button type="button" onClick={() => pick(p.slug)} className="text-left font-medium underline decoration-dotted underline-offset-4">
                    {p.title}
                  </button>
                )}
                <p className="font-mono text-xs text-[var(--accent)]">
                  {p.context} · {p.period}
                </p>
                {slug && <p className="mt-1 opacity-80">{p.summary}</p>}
                {slug && <p className="mt-1 font-mono text-[11px] opacity-60">{p.tags.join(" · ")}</p>}
                {slug && (p.links.live || p.links.repo) && (
                  <p className="mt-1 flex gap-3 text-xs text-[var(--accent)]">
                    {p.links.live && <a href={p.links.live} aria-label={`${p.title} live site`} className="underline">Live</a>}
                    {p.links.repo && <a href={p.links.repo} aria-label={`${p.title} source code`} className="underline">Code</a>}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </WindowPanel>
      )}
    </>
  );
}
