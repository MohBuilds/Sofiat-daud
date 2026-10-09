import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
const manrope = localFont({
  src: [
    { path: "../../public/fonts/manrope-regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/manrope-medium.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/manrope-bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: "Sofiat Daud — Public Health Research & Community Engagement",
  description:
    "Sofiat Daud is a public health researcher and community engagement practitioner, with experience in qualitative research, youth wellbeing and health education. Currently undertaking master's study at Keele University.",
  keywords: [
    "public health",
    "health equity",
    "youth empowerment",
    "community health",
    "research",
    "health advocacy",
    "HPV vaccination",
    "maternal health",
    "health education",
    "Nigeria",
    "UK",
    "Healthwatch Greenwich",
    "WAND UK",
  ],
  authors: [{ name: "Sofiat Daud" }],
  creator: "Sofiat Daud",
  publisher: "Sofiat Daud",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Sofiat Daud — Public Health Research & Community Engagement",
    description:
      "Qualitative research, community engagement and health education across London and Nigeria. Explore Sofiat's research, experience and education.",
    type: "website",
    locale: "en_GB",
    siteName: "Sofiat Daud Portfolio",
    images: [
      {
        url: "/sofiat_speaking.jpg",
        width: 1200,
        height: 630,
        alt: "Sofiat Daud - Public Health Professional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sofiat Daud - Public Health Professional",
    description:
      "Bridging communities and health through research, education, and advocacy",
    images: ["/sofiat_speaking.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={manrope.variable}>
        <div hidden dangerouslySetInnerHTML={{ __html: "<!-- THESIS: Public health, in person. OWN-WORLD: Forest green, paper white, lime, documentary photography, Manrope. STORY: Meet Sofiat, inspect her contribution, read research, contact her. FIRST VIEWPORT: Oversized listening headline beside a tall speaking photograph, direct work link. FORM: Code-led documentary portfolio; user approved the proposal and instructed direct implementation. No concept roll or generated comp was used. FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance -->" }} />
        {children}
      </body>
    </html>
  );
}
