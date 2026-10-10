"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

/** A quiet sun/moon switch. Light is the designed default; the choice is remembered and applied before first paint by the inline script in layout.tsx. */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* private mode: the choice just won't persist */ }
  };
  return <button type="button" className="theme-toggle" onClick={toggle} aria-pressed={dark} aria-label="Dark mode">
    {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
  </button>;
}
