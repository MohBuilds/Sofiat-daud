import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

// Manrope is self-hosted (src/fonts, OFL licence alongside); Bricolage Grotesque is fetched and self-hosted at build time.
const manrope = localFont({
  src: [
    { path: "../fonts/manrope-regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/manrope-medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/manrope-bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-text",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  // One origin (lib/site-url.ts) drives absolute social-image URLs, the canonical link, robots and the sitemap.
  metadataBase: siteUrl ?? new URL("http://localhost:3000"),
  ...(siteUrl ? { alternates: { canonical: siteUrl.href } } : {}),
  title: site.title,
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.name }],
  openGraph: {
    title: site.title,
    description: site.description,
    type: "profile",
    locale: site.locale,
    siteName: site.name,
    images: [{ ...site.shareImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.shareImage.url],
  },
};

export const viewport: Viewport = { themeColor: site.themeColor, colorScheme: "light dark" };

/** Runs before first paint: enables motion unless the visitor prefers reduced motion, and restores a saved dark theme without a flash. */
const earlyScript =
  "if(matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.classList.add('motion');" +
  "try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
