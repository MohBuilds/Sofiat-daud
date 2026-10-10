// Facts below follow Sofiat's Public Health Researcher CV (October 2026).
// Bracketed spans, e.g. "[12 focus groups]", are rendered as highlighted codes.

export const contact = {
  email: "daudsoffiyah808@gmail.com",
  phone: { label: "+44 7462 264362", href: "tel:+447462264362" },
  linkedin: "https://www.linkedin.com/in/soffiyah-daud-9baaa722b/",
  location: "London, UK",
};

export const cvs = [
  { label: "Public health research CV", href: "/cv/sofiat-daud-cv-public-health-researcher.pdf" },
  { label: "Community engagement CV", href: "/cv/sofiat-daud-cv-community-engagement.pdf" },
];

export const glance: { term: string; detail: string[] }[] = [
  { term: "Methods", detail: ["Focus group facilitation", "Interviewing", "Thematic analysis", "Survey development", "Epidemiology"] },
  { term: "Tools", detail: ["SPSS", "Microsoft Excel (Advanced)", "PowerPoint", "Word"] },
  { term: "Languages", detail: ["English (fluent)", "Yoruba (native)"] },
];

export type Chapter = {
  id: string;
  role: string;
  organisation: string;
  period: string;
  place: string;
  line: string;
  points: string[];
  photo?: { src: string; alt: string; caption: string; width: number; height: number; position?: string };
};

export const chapters: Chapter[] = [
  {
    id: "healthwatch",
    role: "Peer Researcher",
    organisation: "Healthwatch Greenwich & Southeast Cancer Alliance",
    period: "February 2025 – present",
    place: "London",
    line: "Listening for the barriers to HPV vaccination.",
    points: [
      "Conducted a qualitative study into barriers to HPV vaccination, running [12 focus groups] and [30+ individual interviews] with people from diverse communities.",
      "Analysed focus group and interview data using [thematic analysis] to inform public health strategy and intervention design.",
      "Developed [500+ culturally tailored health education materials] across 3 campaigns; HPV vaccine inquiries [rose 25%] over the campaign period.",
    ],
  },
  {
    id: "nphcda",
    role: "Public Health Intern",
    organisation: "National Primary Health Care Development Agency (NPHCDA)",
    period: "July – October 2024",
    place: "Nigeria",
    line: "Immunisation data for 10,000+ children.",
    points: [
      "Maintained and analysed data from an immunisation tracking system covering [10,000+ children], within a programme that saw a 5% rise in regional vaccination rates.",
      "Prepared data analysis and reports for [3 national rural health campaigns] on preventive care and disease surveillance.",
      "Contributed to health promotion materials for community outreach in underserved areas.",
    ],
  },
  {
    id: "wand",
    role: "Youth Worker",
    organisation: "WAND UK (Women’s Association for Networking and Development)",
    period: "May 2025 – present",
    place: "London",
    line: "Weekly safeguarding and wellbeing workshops for young women.",
    points: [
      "Designed and delivered weekly safeguarding and wellbeing workshops for groups of [25+ young women], with a [15% improvement in safety outcomes].",
      "Managed a monthly caseload of [10+ vulnerable young people], referring them to mental health and social care services.",
      "Built youth engagement strategies aligned with safeguarding protocols.",
    ],
    photo: { src: "/photos/workshop-flipchart.jpg", alt: "Young women writing ideas on a large sheet of paper during a workshop", caption: "Workshop session: writing up the group’s ideas.", width: 1170, height: 760, position: "50% 45%" },
  },
  {
    id: "young-mums",
    role: "Health Promotion Volunteer",
    organisation: "Young Mums Support Network",
    period: "October 2024 – April 2025",
    place: "London",
    line: "Maternal and child health content for young mothers.",
    points: [
      "Created evidence-based maternal and child health content reaching [2,000+ people] on social media.",
      "Ran fortnightly workshops for [40+ young mothers] on pregnancy, postnatal care and early childhood development.",
      "Worked with a multidisciplinary team to identify service gaps and improve accessibility for vulnerable groups.",
    ],
    photo: { src: "/photos/workshop-table.jpg", alt: "Four people around a table writing notes during a community discussion", caption: "Community discussion around the table.", width: 1170, height: 478, position: "50% 50%" },
  },
];

export const writing = [
  { title: "Closing the gap: young people’s ideas for HPV vaccination", kind: "Research report", source: "Healthwatch Greenwich", date: "August 2025", href: "https://healthwatchgreenwich.co.uk/news/2025-08-13/closing-gap-hpv-vaccination-young-peoples-ideas-change" },
  { title: "A bright future in the fight against HPV-related cancers", kind: "Article", source: "Healthwatch Greenwich", date: "February 2025", href: "https://healthwatchgreenwich.co.uk/blog/2025-02-24/bright-future-fight-against-hpv-related-cancers" },
  { title: "Young Londoners’ health experiences", kind: "Video", source: "YouTube", date: "", href: "https://www.youtube.com/watch?v=jZTaOhQQ_fk" },
];

// Every statement below is taken from the dissertation itself (May 2025): abstract, 1.6, 2.2-2.6, 3.1-3.3, 5.1 and 6.
export const dissertation = {
  title: "The Role of Education in Shaping Attitudes towards HPV Vaccination among Nigerian Youths",
  context: "A literature review, so no new data were collected. The full text is available on request.",
  question: "How does the level of formal education influence Nigerian young adults’ perceptions of HPV vaccination?",
  method: "Peer-reviewed studies from 2018 to 2024, drawn from five databases and by snowballing. Sixteen articles were appraised with the CASP and JBI checklists and analysed thematically through the Health Belief Model.",
  findings: [
    "Formal education improved HPV knowledge and acceptance of the vaccine.",
    "Cultural misconceptions and gender norms, such as the belief that the vaccine encourages promiscuity, weakened education efforts.",
    "School- and community-based interventions were the most effective.",
    "Gaps in policy and health infrastructure, such as vaccine supply and teacher training, limited education’s impact.",
  ],
  recommendation: "Put HPV education in school curricula and community health services, use culturally sensitive messaging, and involve religious and community leaders.",
  limits: "The literature leaned towards southern Nigeria, relied mostly on short-term studies and often used self-reported data.",
};

export const education = [
  {
    award: "Master of Public Health (MPH)",
    place: "Keele University",
    period: "September 2026 – present",
    note: "Modules: Applied Epidemiology · Health Promotion · Health Protection Function of Public Health · Global Health · Community Action Targeting Health Inequalities · Research Dissertation",
  },
  {
    award: "BSc (Hons) Public Health, Upper Second-Class (2:1)",
    place: "University of Greenwich",
    period: "2025",
    note: "",
  },
  {
    award: "International Foundation in Health & Social Care",
    place: "International Greenwich College",
    period: "2021",
    note: "",
  },
];

export const credentials = [
  { name: "Student Member, Faculty of Public Health", detail: "Royal Colleges of Physicians, UK · September 2025" },
  { name: "Essential Epidemiologic Tools for Public Health Practice", detail: "Johns Hopkins University" },
  { name: "COVID-19 Contact Tracing", detail: "Johns Hopkins University" },
  { name: "Safeguarding Level 3", detail: "" },
  { name: "Youth Work Essentials", detail: "" },
  { name: "Mental Health Awareness for Professionals", detail: "" },
  { name: "Phlebotomy Competence", detail: "" },
];
