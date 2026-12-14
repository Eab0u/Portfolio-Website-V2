import Link from "next/link";
import CursorDot from "@/components/CursorDot";
import Letterbox from "@/components/Letterbox";
import Preloader from "@/components/Preloader";
import HelloPill from "@/components/HelloPill";
import HelpButton from "@/components/HelpButton";
import ContactButton from "@/components/ContactButton";
import IslandMap from "@/components/IslandMap";
import IslandSwipe from "@/components/IslandSwipe";
import IslandKeys from "@/components/IslandKeys";
import PlayLayer from "@/components/play/PlayLayer";
import BackToHub from "@/components/BackToHub";
import AboutButton from "@/components/AboutButton";
import ProjectsButton from "@/components/ProjectsButton";
import SettingsButton from "@/components/SettingsButton";
import ScrambleText from "@/components/ScrambleText";
import TitleReveal from "@/components/TitleReveal";
import LookHint from "@/components/LookHint";
import ShootingStar from "@/components/ShootingStar";
import SceneClient from "@/components/SceneClient";
import { profile } from "../../content/profile";

export default function Home() {
  return (
    <main id="main" className="relative h-dvh w-full overflow-hidden">
      <div className="absolute inset-0">
        <SceneClient />
      </div>
      <ShootingStar />
      <Preloader />
      <Letterbox />
      <CursorDot />
      <div className="chrome">
        <HelloPill />
        <HelpButton />
        <ContactButton />
        <AboutButton />
        <ProjectsButton />
        <SettingsButton />
      </div>
      <BackToHub />
      <PlayLayer />
      <IslandKeys />
      <IslandSwipe />
      <div className="chrome">
      <IslandMap />
      <header className="pointer-events-none absolute inset-x-0 bottom-12 text-center">
        <LookHint />
        <TitleReveal>
          <h1 className="px-4 text-4xl font-semibold tracking-tight text-balance"><ScrambleText text={profile.name.replace("-", "\u2011")} /></h1>
          <p className="mt-2 text-sm opacity-70">{profile.tagline}</p>
        </TitleReveal>
      </header>
      <footer className="pointer-events-none absolute inset-x-0 bottom-6 text-center text-xs opacity-70">
        Built by Claude, one commit at a time.
      </footer>
      </div>
      <div className="chrome">
      <nav aria-label="More pages" className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center gap-4 text-xs text-[var(--accent)]">
        <Link href="/timeline" className="pointer-events-auto underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
          Timeline
        </Link>
        <Link href="/credits" className="pointer-events-auto underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
          Credits
        </Link>
      </nav>
      </div>
      <noscript>
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[var(--bg)] p-6 text-center">
          <p className="max-w-md text-sm">{profile.name}: this world is a 3D scene and needs JavaScript. Until then, here are the links.</p>
          <nav aria-label="Fallback links" className="flex flex-wrap justify-center gap-4 text-sm text-[var(--accent)] underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
            <a href={profile.links.github}>GitHub</a>
            <a href={profile.links.linkedin}>LinkedIn</a>
            <a href="/timeline">Timeline</a>
            <a href="/credits">Credits</a>
          </nav>
        </div>
      </noscript>
    </main>
  );
}
