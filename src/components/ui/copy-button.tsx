"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";

/** Copies a value to the clipboard. The button fills and the icon becomes a tick for two seconds; a live region announces it. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  const copy = async () => {
    try { await navigator.clipboard.writeText(value); } catch { return; }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return <>
    <button type="button" className="copy-button" onClick={copy} aria-label={`Copy ${label}`} data-copied={copied || undefined}>
      {copied ? <Check size={18} strokeWidth={2.25} aria-hidden="true" /> : <Copy size={18} strokeWidth={2} aria-hidden="true" />}
    </button>
    <span className="sr-only" role="status">{copied ? `${label} copied` : ""}</span>
  </>;
}
