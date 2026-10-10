"use client";

import { Check, ChevronDown, Download } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cvUpdated, type CvFile } from "@/content/site";

type CvMenuProps = {
  files: CvFile[];
  /** Text on the main button. */
  label?: string;
  variant?: "bar" | "hero";
  /** Which way the list opens. Use "up" near the bottom of a clipped area. */
  placement?: "down" | "up";
};

/**
 * A split download button. The main part downloads the default CV in one click; the chevron
 * opens a list of every CV with its type and size. A disclosure (not an ARIA menu), so it
 * works with plain Tab, Enter and Escape. The icon turns into a tick after a download.
 */
export function CvMenu({ files, label = "CV", variant = "bar", placement = "down" }: CvMenuProps) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const panelId = useId();
  const [primary] = files;

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const downloaded = () => {
    setOpen(false);
    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 2400);
  };

  return <div
    ref={root}
    className={`cv-split cv-${variant}`}
    data-open={open || undefined}
    data-done={done || undefined}
    data-placement={placement}
    onBlur={event => { if (open && !root.current?.contains(event.relatedTarget as Node | null)) setOpen(false); }}
  >
    <a className="cv-main" href={primary.href} download="" onClick={downloaded}>
      <span className="cv-label">{label}</span>
      <span className="cv-icon" aria-hidden="true">{done ? <Check size={18} strokeWidth={2.25} /> : <Download size={18} strokeWidth={2} />}</span>
      <span className="sr-only"> (PDF download)</span>
    </a>
    <button ref={toggle} type="button" className="cv-toggle" aria-expanded={open} aria-controls={panelId} aria-label="Choose a CV" onClick={() => setOpen(value => !value)}>
      <ChevronDown size={18} strokeWidth={2} aria-hidden="true" />
    </button>
    <div id={panelId} className="cv-panel" hidden={!open} tabIndex={-1}>
      <ul>
        {files.map((file, index) => <li key={file.href}>
          <a className="cv-item" href={file.href} download="" onClick={downloaded}>
            <span>
              <span className="cv-item-title">{file.label}</span>
              <span className="cv-item-meta">PDF · {file.size}{index === 0 ? " · default" : ""}</span>
            </span>
            <Download size={18} strokeWidth={2} aria-hidden="true" />
            <span className="sr-only"> (PDF download)</span>
          </a>
        </li>)}
      </ul>
      <p className="cv-note">Updated {cvUpdated}</p>
    </div>
    <span className="sr-only" role="status">{done ? "CV downloaded" : ""}</span>
  </div>;
}
