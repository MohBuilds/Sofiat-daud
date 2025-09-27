import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import CustomCursor from "@/components/custom-cursor";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"), // Update with your actual domain
  title: "Sofiat Daud - Public Health Professional | Health Equity Advocate",
  description:
    "Public Health Professional specializing in youth empowerment, health equity, and community-driven research. Expert in HPV vaccination awareness, maternal health, and health education programs across Nigeria and UK.",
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
    title: "Sofiat Daud - Public Health Professional",
    description:
      "Bridging communities and health through research, education, and advocacy. Expert in youth health programs and health equity initiatives.",
    type: "website",
    locale: "en_US",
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
  verification: {
    google: "your-google-verification-code", // Add your Google verification code
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
