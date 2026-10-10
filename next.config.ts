import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  // Pin file tracing to this folder so a lockfile elsewhere on the machine is never picked as the workspace root.
  outputFileTracingRoot: process.cwd(),

  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },

  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },

  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      // The old CV link is still shared in places. It now points at the current research CV; temporary so the target can change.
      { source: "/resume.pdf", destination: "/cv/sofiat-daud-cv-public-health-researcher.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
