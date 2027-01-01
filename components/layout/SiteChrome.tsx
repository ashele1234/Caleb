"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CursorLens } from "@/components/ui/CursorLens";
import { BackToTop } from "@/components/ui/BackToTop";
import { GridField } from "@/components/ui/GridField";
import { usePreferences } from "@/components/providers/ThemeProvider";
import type { Database } from "@/lib/content";

/** A low server-room hum, created only after the visitor turns sound on. */
function useAmbient(sound: boolean) {
  const contextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!sound) {
      const ctx = contextRef.current;
      if (ctx) {
        void ctx.close();
        contextRef.current = null;
      }
      return;
    }

    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;

    const ctx = new AudioCtor();
    contextRef.current = ctx;

    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 320;
    filter.connect(gain);

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = 58;
    osc.connect(filter);
    osc.start();

    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.value = 87;
    osc2.detune.value = 6;
    const gain2 = ctx.createGain();
    gain2.gain.value = 0.4;
    osc2.connect(gain2).connect(filter);
    osc2.start();

    gain.gain.linearRampToValueAtTime(0.022, ctx.currentTime + 2.2);

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      osc.frequency.setTargetAtTime(58 + ratio * 26, ctx.currentTime, 0.4);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
      setTimeout(() => void ctx.close(), 600);
      contextRef.current = null;
    };
  }, [sound]);
}

export function SiteChrome({
  children,
  projects,
  posts,
}: {
  children: React.ReactNode;
  projects: Database["projects"];
  posts: Database["posts"];
}) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { sound } = usePreferences();
  useAmbient(sound);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <GridField />
      <CursorLens />
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main" className="relative z-10">
        {children}
      </main>
      <Footer />
      <BackToTop />

      <button
        type="button"
        onClick={() => setPaletteOpen(true)}
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-4 py-2.5 text-[12px] font-medium backdrop-blur-md transition-colors hover:border-line-strong hover:bg-surface-2"
      >
        <Sparkles className="size-3.5 text-accent" />
        Ask Caleb
      </button>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        data={{ projects, posts }}
      />
    </>
  );
}
