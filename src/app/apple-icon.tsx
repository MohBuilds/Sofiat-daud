import { ImageResponse } from "next/og";

// The home-screen icon: the same mark as icon.svg (indigo square, chalk ring, turmeric dot).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#172a6e" }}>
      <div style={{ width: 124, height: 124, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 62, border: "14px solid #dfe6f7" }}>
        <div style={{ width: 50, height: 50, borderRadius: 25, background: "#f0b429" }} />
      </div>
    </div>,
    size,
  );
}
