import { ArrowDown, ArrowUpRight, Download, Mail, type LucideIcon } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

type ActionKind = "anchor" | "external" | "download" | "mail";
const icons: Record<ActionKind, LucideIcon> = { anchor: ArrowDown, external: ArrowUpRight, download: Download, mail: Mail };

/** One link component; the icon always tells the truth about where the link goes. */
export function ActionLink({ href, children, kind = "anchor", variant = "line", className = "" }: { href: string; children: ReactNode; kind?: ActionKind; variant?: "solid" | "line" | "text"; className?: string }) {
  const Icon = icons[kind];
  const extra = kind === "external" ? { target: "_blank", rel: "noopener noreferrer" } : kind === "download" ? { download: "" } : {};
  return <a className={`action action-${variant} ${className}`} href={href} {...extra}>
    <span>{children}</span><Icon size={18} strokeWidth={2} aria-hidden="true" />
    {kind === "external" && <span className="sr-only"> (opens in a new tab)</span>}
    {kind === "download" && <span className="sr-only"> (PDF download)</span>}
  </a>;
}

/** Renders "[coded phrase]" spans as highlighter marks, the way a transcript is coded during thematic analysis. */
export function Coded({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return <>{parts.map((part, i) => part.startsWith("[") ? <mark key={i} className="code" data-reveal>{part.slice(1, -1)}</mark> : part)}</>;
}

/* Adire eleko: Yoruba indigo resist cloth, built from framed squares that each carry one motif. */
const motifs = [
  // olókun rings
  (x: number, y: number) => <g key="r"><circle cx={x + 50} cy={y + 50} r={12} pathLength={1} /><circle cx={x + 50} cy={y + 50} r={25} pathLength={1} /><circle cx={x + 50} cy={y + 50} r={38} pathLength={1} /></g>,
  // stitched dots
  (x: number, y: number) => <g key="d" className="adire-dots">{[0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].map(j => <circle key={`${i}${j}`} cx={x + 20 + i * 20} cy={y + 20 + j * 20} r={3} />))}</g>,
  // ladder
  (x: number, y: number) => <path key="l" pathLength={1} d={`M${x + 32} ${y + 12}V${y + 88}M${x + 68} ${y + 12}V${y + 88}${[0, 1, 2, 3, 4].map(i => `M${x + 32} ${y + 20 + i * 15}H${x + 68}`).join("")}`} />,
  // river waves
  (x: number, y: number) => <path key="w" pathLength={1} d={[0, 1, 2, 3].map(i => `M${x + 10} ${y + 26 + i * 16}q10 -9 20 0t20 0t20 0t20 0`).join("")} />,
  // crossed square with a seed
  (x: number, y: number) => <g key="x"><path pathLength={1} d={`M${x + 16} ${y + 16}L${x + 84} ${y + 84}M${x + 84} ${y + 16}L${x + 16} ${y + 84}`} /><circle cx={x + 50} cy={y + 50} r={9} pathLength={1} /></g>,
  // leaf spine
  (x: number, y: number) => <path key="f" pathLength={1} d={`M${x + 50} ${y + 10}V${y + 90}${[0, 1, 2, 3].map(i => `M${x + 50} ${y + 26 + i * 16}l-22 -12M${x + 50} ${y + 26 + i * 16}l22 -12`).join("")}`} />,
];

export function Adire({ cols, rows, className = "", seed = 0 }: { cols: number; rows: number; className?: string; seed?: number }) {
  const cells = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const index = r * cols + c;
    const motif = motifs[(c * 2 + r * 3 + seed) % motifs.length];
    cells.push(<g key={index} className="adire-cell" style={{ "--i": index } as CSSProperties}>
      <rect x={c * 100 + 4} y={r * 100 + 4} width={92} height={92} pathLength={1} />
      {motif(c * 100, r * 100)}
    </g>);
  }
  return <svg className={`adire ${className}`} viewBox={`0 0 ${cols * 100} ${rows * 100}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">{cells}</svg>;
}
