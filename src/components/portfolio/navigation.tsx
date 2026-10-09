"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ActionLink } from "./primitives";

const links = [{ label: "Selected work", href: "#work" }, { label: "Research", href: "#research" }, { label: "About", href: "#about" }];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 35 });
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id === "hero-section" ? "" : `#${visible.target.id}`);
    }, { rootMargin: "-15% 0px -45% 0px", threshold: [0, 0.1, 0.3] });
    for (const link of links) { const element = document.querySelector(link.href); if (element) observer.observe(element); }
    const hero = document.getElementById("hero-section");
    if (hero) observer.observe(hero);
    const contact = document.getElementById("contact");
    if (contact) observer.observe(contact);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const resize = () => { if (window.innerWidth > 760) setOpen(false); };
    window.addEventListener("keydown", close); window.addEventListener("resize", resize);
    return () => { window.removeEventListener("keydown", close); window.removeEventListener("resize", resize); };
  }, [open]);
  return <header id="top" className="site-header">
    <div className="header-inner page-width">
      <a className="wordmark" href="#top" aria-label="Sofiat Daud, back to top"><span className="wordmark-monogram" aria-hidden="true">sd.</span><span>Sofiat Daud</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <a key={link.href} href={link.href} className={active === link.href ? "is-active" : ""} aria-current={active === link.href ? "location" : undefined}>{link.label}</a>)}</nav>
      <div className="header-actions"><ActionLink href="#contact" variant="secondary">Let’s talk</ActionLink><button ref={toggle} className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="mobile-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button></div>
    </div>
    <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" aria-hidden={!open} inert={!open} initial={false} animate={{ height: open ? "auto" : 0 }} transition={{ duration: reduced ? 0 : 0.25 }}>
      <div className="page-width">{links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={20} aria-hidden="true" /></a>)}</div>
    </motion.nav>
    <motion.div className="reading-progress" style={{ scaleX: progress }} aria-hidden="true" />
  </header>;
}
