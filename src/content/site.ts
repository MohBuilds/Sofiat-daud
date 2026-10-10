// Site-wide facts. Everything here follows Sofiat's Public Health Researcher CV (October 2026).

export const site = {
  name: "Sofiat Daud",
  title: "Sofiat Daud — Public Health Researcher",
  description:
    "Sofiat Daud is a public health researcher working in qualitative research, health inequalities and community engagement across London and Nigeria. Master of Public Health student at Keele University.",
  keywords: [
    "public health",
    "qualitative research",
    "health inequalities",
    "community engagement",
    "HPV vaccination",
    "thematic analysis",
    "Healthwatch Greenwich",
    "Keele University",
    "London",
    "Nigeria",
  ],
  domain: "sofiatdaud.online",
  locale: "en_GB",
  themeColor: "#172a6e",
} as const;

export const contact = {
  email: "daudsoffiyah808@gmail.com",
  phone: { label: "+44 7462 264362", href: "tel:+447462264362" },
  linkedin: "https://www.linkedin.com/in/soffiyah-daud-9baaa722b/",
  location: "London, UK",
} as const;

/** CV downloads. The files live in public/cv; keep these names when replacing a PDF. File sizes are read at build time. */
export const cvs = [
  { label: "Public health research CV", href: "/cv/sofiat-daud-cv-public-health-researcher.pdf" },
  { label: "Community engagement CV", href: "/cv/sofiat-daud-cv-community-engagement.pdf" },
] as const;

/** Shown in the CV menu. Update it whenever the CV PDFs are replaced. */
export const cvUpdated = "October 2026";

export type CvFile = { label: string; href: string; size: string };
