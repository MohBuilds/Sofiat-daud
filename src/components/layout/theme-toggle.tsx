"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

/** A quiet sun/moon switch. Light is the designed default; the choice is remembered and applied before first paint by the inline script in layout.tsx. The change fades unless the visitor prefers reduced motion. */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    const root = document.documentElement;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("theme-fading");
      window.setTimeout(() => root.classList.remove("theme-fading"), 500);
    }
    root.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* private mode: the choice just won't persist */ }
  };
  return <button type="button" className="theme-toggle" onClick={toggle} aria-pressed={dark} aria-label="Dark mode">
    {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
  </button>;
}
