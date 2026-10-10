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

/** One link component; the icon always tells the truth about where the link goes. */
export function ActionLink({ href, children, kind = "anchor", variant = "line", className = "" }: ActionLinkProps) {
  const Icon = icons[kind];
  const extra = kind === "external" ? { target: "_blank", rel: "noopener noreferrer" } : kind === "download" ? { download: "" } : {};
  return <a className={`action action-${variant} ${className}`} href={href} {...extra}>
    <span>{children}</span><Icon size={18} strokeWidth={2} aria-hidden="true" />
    {kind === "external" && <span className="sr-only"> (opens in a new tab)</span>}
    {kind === "download" && <span className="sr-only"> (PDF download)</span>}
  </a>;
}
