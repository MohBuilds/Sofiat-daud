import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { getSiteUrl } from "@/lib/site-url";

const manrope = localFont({
  src: [
    { path: "../../public/fonts/manrope-regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/manrope-medium.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/manrope-bold.ttf", weight: "700", style: "normal" },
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

const contract = `<!--
THESIS: Sofiat's work is listening, so the page is her field notebook dyed in adire indigo: evidence coded out of community voices. It refuses the card-grid portfolio and the Notion paper look.
OWN-WORLD: adire indigo fields with chalk resist motifs in framed squares; cool washed-cotton reading pages; turmeric highlighter codes on her figures; Bricolage Grotesque display over Manrope text; flat layered colour, no shadows, square corners.
STORY: a recruiter knows who she is and what she does in one viewport, reads four coded fieldwork chapters, then downloads a CV or writes to her.
FIRST VIEWPORT: full-bleed adire cloth drawing in on indigo; name in two lines at 6rem; role line, one-sentence mission, turmeric "See the fieldwork" and "Download CV"; nothing else competes with the name. The first photograph, Sofiat speaking, opens the Fieldwork section.
FORM: Field Notes, user-pinned over the roll (own list position 1); seed 6a322ac2.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->`;

const description = "Sofiat Daud is a public health researcher working in qualitative research, health inequalities and community engagement across London and Nigeria. Master of Public Health student at Keele University.";
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  // Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every build, so social images resolve to the live domain.
  metadataBase: siteUrl ?? new URL("http://localhost:3000"),
  ...(siteUrl ? { alternates: { canonical: siteUrl.href } } : {}),
  title: "Sofiat Daud — Public Health Researcher",
  description,
  keywords: ["public health", "qualitative research", "health inequalities", "community engagement", "HPV vaccination", "thematic analysis", "Healthwatch Greenwich", "Keele University", "London", "Nigeria"],
  authors: [{ name: "Sofiat Daud" }],
  openGraph: {
    title: "Sofiat Daud — Public Health Researcher",
    description,
    type: "profile",
    locale: "en_GB",
    siteName: "Sofiat Daud",
    images: [{ url: "/photos/speaking.jpg", width: 1096, height: 1462, alt: "Sofiat Daud speaking at a Healthwatch Greenwich community event" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sofiat Daud — Public Health Researcher",
    description,
    images: ["/photos/speaking.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#172a6e", colorScheme: "light dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "if(matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.classList.add('motion');try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}" }} />
      </head>
      <body>
        <div hidden dangerouslySetInnerHTML={{ __html: contract }} />
        {children}
      </body>
    </html>
  );
}
