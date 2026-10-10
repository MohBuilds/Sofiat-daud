import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ReactElement } from "react";
import { site } from "@/content/site";

// The link-preview card shown by LinkedIn, WhatsApp, Slack and others. Generated at build time.
export const alt = `${site.name}, public health researcher`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CLOTH = "#dfe6f7";
const COLS = 12;
const ROWS = 7;

/** One adire square: a frame and a motif, in the same six patterns as the site's cloth. */
function cell(c: number, r: number): ReactElement[] {
  const x = c * 100;
  const y = r * 100;
  const common = { fill: "none", stroke: CLOTH, strokeWidth: 1.6 };
  const frame = <rect key="f" x={x + 4} y={y + 4} width={92} height={92} {...common} strokeOpacity={0.55} />;
  switch ((c * 2 + r * 3) % 6) {
    case 0: return [frame, ...[12, 25, 38].map(radius => <circle key={radius} cx={x + 50} cy={y + 50} r={radius} {...common} />)];
    case 1: return [frame, ...[0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].map(j => <circle key={`${i}${j}`} cx={x + 20 + i * 20} cy={y + 20 + j * 20} r={3} fill={CLOTH} />))];
    case 2: return [frame, <path key="p" {...common} d={`M${x + 32} ${y + 12}V${y + 88}M${x + 68} ${y + 12}V${y + 88}${[0, 1, 2, 3, 4].map(i => `M${x + 32} ${y + 20 + i * 15}H${x + 68}`).join("")}`} />];
    case 3: return [frame, <path key="p" {...common} d={[0, 1, 2, 3].map(i => `M${x + 10} ${y + 26 + i * 16}q10 -9 20 0t20 0t20 0t20 0`).join("")} />];
    case 4: return [frame, <path key="p" {...common} d={`M${x + 16} ${y + 16}L${x + 84} ${y + 84}M${x + 84} ${y + 16}L${x + 16} ${y + 84}`} />, <circle key="c" cx={x + 50} cy={y + 50} r={9} {...common} />];
    default: return [frame, <path key="p" {...common} d={`M${x + 50} ${y + 10}V${y + 90}${[0, 1, 2, 3].map(i => `M${x + 50} ${y + 26 + i * 16}l-22 -12M${x + 50} ${y + 26 + i * 16}l22 -12`).join("")}`} />];
  }
}

export default async function OpenGraphImage() {
  const [bold, regular] = await Promise.all([
    readFile(path.join(process.cwd(), "src/fonts/manrope-bold.ttf")),
    readFile(path.join(process.cwd(), "src/fonts/manrope-regular.ttf")),
  ]);

  const squares: ReactElement[] = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) squares.push(<g key={`${c}-${r}`}>{cell(c, r)}</g>);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#172a6e", fontFamily: "Manrope" }}>
      <svg width={1200} height={630} viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0, opacity: 0.34 }}>{squares}</svg>
      <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", background: "linear-gradient(90deg, rgba(23,42,110,0.94) 0%, rgba(23,42,110,0.72) 52%, rgba(23,42,110,0) 100%)" }} />
      <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "flex-end", width: "100%", padding: "0 84px 76px" }}>
        <div style={{ fontSize: 132, fontWeight: 700, lineHeight: 0.95, letterSpacing: -5, color: "#eef1f8" }}>{site.name}</div>
        <div style={{ marginTop: 30, fontSize: 38, fontWeight: 700, color: "#eef1f8" }}>Public health researcher</div>
        <div style={{ marginTop: 10, fontSize: 30, color: "#b8c2e2" }}>MPH student at Keele University · London and Nigeria</div>
        <div style={{ marginTop: 44, display: "flex", alignItems: "center" }}>
          <div style={{ width: 72, height: 8, background: "#f0b429" }} />
          <div style={{ marginLeft: 22, fontSize: 30, fontWeight: 700, color: "#f0b429" }}>{site.domain}</div>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Manrope", data: bold, weight: 700, style: "normal" },
        { name: "Manrope", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
