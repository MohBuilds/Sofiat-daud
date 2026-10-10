"use client";

import { useEffect } from "react";

/** Marks [data-reveal] elements once they enter view. Content is visible by default; CSS only animates when <html> carries .motion. */
export function RevealObserver() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const updateMotion = () => document.documentElement.classList.toggle("motion", preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);
    return () => preference.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) { items.forEach(el => (el.dataset.in = "true")); return; }
    const observer = new IntersectionObserver(entries => {
      // Anything already scrolled past (a fast scroll or an anchor jump) is revealed too, so nothing stays hidden above the reader.
      for (const entry of entries) if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) { (entry.target as HTMLElement).dataset.in = "true"; observer.unobserve(entry.target); }
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.2 });
    items.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
