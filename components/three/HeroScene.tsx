"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { NeuralCore, ParticleField } from "./NeuralCore";
import { usePreferences } from "@/components/providers/ThemeProvider";

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

/**
 * Client-only WebGL hero. Degrades to a static CSS artifact when WebGL is
 * unavailable, when the visitor prefers reduced motion, or on save-data.
 */
export function HeroScene({ className }: { className?: string }) {
  const { reduceMotion } = usePreferences();
  const holder = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setWebgl(supportsWebGL());
  }, []);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.02,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const still = reduceMotion || webgl === false;

  return (
    <div ref={holder} className={className} aria-hidden>
      {webgl === null && <div className="absolute inset-0 animate-pulse rounded-full bg-accent/10 blur-3xl" />}

      {webgl && (
        <Canvas
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          dpr={[1, 1.75]}
          frameloop={still || !visible ? "demand" : "always"}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.setClearAlpha(0);
          }}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 6, 5]} intensity={1.5} color="#ffffff" />
          <pointLight position={[-4, -2, 2]} intensity={22} color="#2e5bff" distance={14} />
          <pointLight position={[3, 3, -3]} intensity={14} color="#00ffc2" distance={12} />
          <Suspense fallback={null}>
            <NeuralCore />
            <ParticleField count={still ? 260 : 900} />
          </Suspense>
        </Canvas>
      )}

      {webgl === false && (
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative size-[62%] max-w-[420px] rounded-full border border-accent/30">
            <div className="absolute inset-[12%] rounded-full border border-accent/20" />
            <div className="absolute inset-[26%] rounded-full bg-accent/20 blur-2xl" />
            <div className="spin-slow absolute inset-0 rounded-full border-t border-mint/40" />
          </div>
        </div>
      )}
    </div>
  );
}
