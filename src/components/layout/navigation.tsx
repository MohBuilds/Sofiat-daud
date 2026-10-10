"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site, type CvFile } from "@/content/site";
import { CvMenu } from "@/components/ui/cv-menu";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Fieldwork", href: "#fieldwork" },
  { label: "Writing", href: "#writing" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navigation({ cvs }: { cvs: CvFile[] }) {
  const [open, setOpen] = useState(false);
  const [onIndigo, setOnIndigo] = useState(true);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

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
    const background = Array.from(document.querySelectorAll<HTMLElement>("main, footer"));
    const previousInert = background.map(element => element.inert);
    const previousOverflow = document.body.style.overflow;
    background.forEach(element => { element.inert = true; });
    menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      if (e.key !== "Tab") return;
      const controls = [toggle.current, ...Array.from(menu.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])].filter((element): element is HTMLButtonElement | HTMLAnchorElement => element !== null);
      const index = controls.indexOf(document.activeElement as HTMLButtonElement | HTMLAnchorElement);
      if (index < 0 || (!e.shiftKey && index === controls.length - 1) || (e.shiftKey && index === 0)) {
        e.preventDefault();
        (e.shiftKey ? controls.at(-1) : controls[0])?.focus();
      }
    };
    const onResize = () => { if (window.innerWidth > 860) setOpen(false); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      background.forEach((element, index) => { element.inert = previousInert[index]; });
      window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return <header className={`bar${onIndigo || open ? " bar-on-indigo" : ""}`}>
    <div className="bar-inner">
      <a className="bar-name" href="#top" onClick={() => setOpen(false)}>{site.name}</a>
      <nav className="bar-links" aria-label="Sections">
        {links.map(l => <a key={l.href} href={l.href} aria-current={active === l.href ? "location" : undefined}>{l.label}</a>)}
      </nav>
      <ThemeToggle />
      <div className="bar-cv"><CvMenu files={cvs} variant="bar" /></div>
      <button ref={toggle} className="bar-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
    </div>
    <nav ref={menu} id="menu" className={`menu${open ? " is-open" : ""}`} aria-label="Menu" inert={!open}>
      {links.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
      <div className="menu-cvs">
        {cvs.map((cv, index) => <a key={cv.href} className={index === 0 ? "menu-cv menu-cv-primary" : "menu-cv"} href={cv.href} download="" onClick={() => setOpen(false)}>
          {index === 0 ? "Download CV" : cv.label}<span className="sr-only"> (PDF download)</span>
        </a>)}
      </div>
    </nav>
  </header>;
}
