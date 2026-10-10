import { ArrowDown, ArrowUpRight, Download, Mail, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type ActionKind = "anchor" | "external" | "download" | "mail";

const icons: Record<ActionKind, LucideIcon> = { anchor: ArrowDown, external: ArrowUpRight, download: Download, mail: Mail };

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  kind?: ActionKind;
  variant?: "solid" | "line" | "text";
  className?: string;
};

/** One link component; the icon always tells the truth about where the link goes. Solid and line buttons carry the icon in a square cap. */
export function ActionLink({ href, children, kind = "anchor", variant = "line", className = "" }: ActionLinkProps) {
  const Icon = icons[kind];
  const extra = kind === "external" ? { target: "_blank", rel: "noopener noreferrer" } : kind === "download" ? { download: "" } : {};
  return <a className={`action action-${variant} ${className}`} href={href} {...extra}>
    <span className="action-label">{children}</span>
    <span className="action-icon"><Icon size={18} strokeWidth={2} aria-hidden="true" /></span>
    {kind === "external" && <span className="sr-only"> (opens in a new tab)</span>}
    {kind === "download" && <span className="sr-only"> (PDF download)</span>}
  </a>;
}
