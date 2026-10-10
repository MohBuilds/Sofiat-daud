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
  locale: "en_GB",
  themeColor: "#172a6e",
  shareImage: {
    url: "/photos/speaking.jpg",
    width: 1096,
    height: 1462,
    alt: "Sofiat Daud speaking at a Healthwatch Greenwich community event",
  },
} as const;

export const contact = {
  email: "daudsoffiyah808@gmail.com",
  phone: { label: "+44 7462 264362", href: "tel:+447462264362" },
  linkedin: "https://www.linkedin.com/in/soffiyah-daud-9baaa722b/",
  location: "London, UK",
} as const;

/** CV downloads. The files live in public/cv; keep these names when replacing a PDF. */
export const cvs = [
  { label: "Public health research CV", href: "/cv/sofiat-daud-cv-public-health-researcher.pdf" },
  { label: "Community engagement CV", href: "/cv/sofiat-daud-cv-community-engagement.pdf" },
] as const;
