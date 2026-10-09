"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

export function ActionLink({ href, children, variant = "text", external = false, icon: Icon = ArrowUpRight }: { href: string; children: ReactNode; variant?: "primary" | "secondary" | "text"; external?: boolean; icon?: LucideIcon }) {
  return <motion.a className={`action-link action-${variant}`} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} whileTap={{ scale: 0.98 }}><span>{children}</span><Icon size={18} aria-hidden="true" />{external && <span className="sr-only"> (opens in a new tab)</span>}</motion.a>;
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "blue" }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

export function SectionHeading({ id, title, description }: { id: string; title: string; description?: string }) {
  return <div className="section-heading"><h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function Reveal({ children, variant = "rise" }: { children: ReactNode; variant?: "rise" | "settle" }) {
  const reduced = useReducedMotion();
  return <motion.div initial={false} whileInView={reduced ? undefined : variant === "settle" ? { scale: [0.985, 1] } : { y: [18, 0] }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>;
}

export function Disclosure({ id, title, children, icon: Icon }: { id: string; title: string; children: ReactNode; icon?: LucideIcon }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return <div className={`disclosure${open ? " is-open" : ""}`}>
    <button id={`${id}-trigger`} className="disclosure-trigger" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
      <span>{Icon && <Icon size={18} aria-hidden="true" />}{title}</span>
      <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: reduced ? 0 : 0.2 }}><Plus size={20} aria-hidden="true" /></motion.span>
    </button>
    <motion.div id={id} role="region" aria-labelledby={`${id}-trigger`} aria-hidden={!open} inert={!open} className="disclosure-body" initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>
  </div>;
}
