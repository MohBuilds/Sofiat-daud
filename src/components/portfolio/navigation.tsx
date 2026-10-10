"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cvs } from "./content";

const links = [
  { label: "Fieldwork", href: "#fieldwork" },
  { label: "Writing", href: "#writing" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [onIndigo, setOnIndigo] = useState(true);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);

  // The bar takes the colour of whatever field it sits over, and marks the section being read.
  useEffect(() => {
    const dark = Array.from(document.querySelectorAll<HTMLElement>("[data-field='indigo']"));
    const sections = links.map(l => document.querySelector<HTMLElement>(l.href)).filter((e): e is HTMLElement => !!e);
    const update = () => {
      const probe = 36;
      setOnIndigo(dark.some(el => { const r = el.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; }));
      const line = window.innerHeight * 0.35;
      const current = sections.filter(el => el.getBoundingClientRect().top <= line).pop();
      setActive(current ? `#${current.id}` : "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const onResize = () => { if (window.innerWidth > 860) setOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [open]);

  return <header className={`bar${onIndigo || open ? " bar-on-indigo" : ""}`}>
    <div className="bar-inner">
      <a className="bar-name" href="#top">Sofiat Daud</a>
      <nav className="bar-links" aria-label="Sections">
        {links.map(l => <a key={l.href} href={l.href} aria-current={active === l.href ? "location" : undefined}>{l.label}</a>)}
      </nav>
      <a className="bar-cv" href={cvs[0].href} download="">CV<span className="sr-only"> (PDF download)</span></a>
      <button ref={toggle} className="bar-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
    </div>
    <nav id="menu" className={`menu${open ? " is-open" : ""}`} aria-label="Menu" inert={!open}>
      {links.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
      <a href={cvs[0].href} download="" onClick={() => setOpen(false)}>Download CV<span className="sr-only"> (PDF)</span></a>
    </nav>
  </header>;
}
