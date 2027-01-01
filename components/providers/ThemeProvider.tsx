"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Theme = "dark" | "light";
type Motion = "on" | "off";

type Preferences = {
  theme: Theme;
  motion: Motion;
  sound: boolean;
  reduceMotion: boolean;
  toggleTheme: () => void;
  toggleMotion: () => void;
  toggleSound: () => void;
};

const PreferencesContext = createContext<Preferences | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [motion, setMotion] = useState<Motion>("on");
  const [sound, setSound] = useState(false);
  const [systemReduce, setSystemReduce] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("jack3d-theme") as Theme | null;
    const storedMotion = localStorage.getItem("jack3d-motion") as Motion | null;
    if (storedTheme === "light" || storedTheme === "dark") setTheme(storedTheme);
    if (storedMotion === "off") setMotion("off");

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSystemReduce(query.matches);
    const onChange = (event: MediaQueryListEvent) => setSystemReduce(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("jack3d-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (motion === "off") document.documentElement.dataset.motion = "off";
    else delete document.documentElement.dataset.motion;
    localStorage.setItem("jack3d-motion", motion);
  }, [motion]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  const toggleMotion = useCallback(() => setMotion((m) => (m === "on" ? "off" : "on")), []);
  const toggleSound = useCallback(() => setSound((s) => !s), []);

  const value = useMemo(
    () => ({
      theme,
      motion,
      sound,
      reduceMotion: systemReduce || motion === "off",
      toggleTheme,
      toggleMotion,
      toggleSound,
    }),
    [theme, motion, sound, systemReduce, toggleTheme, toggleMotion, toggleSound],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): Preferences {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("usePreferences must be used inside ThemeProvider");
  return ctx;
}
