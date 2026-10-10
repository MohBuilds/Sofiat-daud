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

export const summary =
  "Public health researcher with a BSc in Public Health and a Master of Public Health under way at Keele University. Over two years of hands-on qualitative research, including [12 focus groups], [30+ in-depth interviews] and thematic analysis of community data on HPV vaccination barriers. I work with diverse and underserved communities, and turn what I hear into [culturally tailored health education].";

export const glance: { term: string; detail: string[] }[] = [
  { term: "Focus", detail: ["Qualitative research", "Health inequalities", "Community engagement"] },
  { term: "Studying", detail: ["Master of Public Health (MPH)", "Keele University, from September 2026"] },
  { term: "Degree", detail: ["BSc (Hons) Public Health, Upper Second-Class (2:1)", "University of Greenwich, 2025"] },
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
  methods: string[];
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
    methods: ["Focus groups", "Interviews", "Thematic analysis"],
    photo: { src: "/photos/healthwatch-team.jpg", alt: "The Healthwatch Greenwich team at an outdoor community event, Sofiat fifth from left in a brown hijab", caption: "With the Healthwatch Greenwich team. Sofiat is fifth from the left.", width: 1170, height: 857, position: "50% 60%" },
  },
  {
    id: "nphcda",
    role: "Public Health Intern",
    organisation: "National Primary Health Care Development Agency (NPHCDA)",
    period: "July – October 2024",
    place: "Nigeria",
    line: "Keeping the immunisation record for 10,000+ children.",
    points: [
      "Maintained and analysed data from an immunisation tracking system covering [10,000+ children], within a programme that saw a 5% rise in regional vaccination rates.",
      "Prepared data analysis and reports for [3 national rural health campaigns] on preventive care and disease surveillance.",
      "Contributed to health promotion materials for community outreach in underserved areas.",
    ],
    methods: ["Immunisation data", "Reporting", "Disease surveillance"],
  },
  {
    id: "wand",
    role: "Youth Worker",
    organisation: "WAND UK (Women’s Association for Networking and Development)",
    period: "May 2025 – present",
    place: "London",
    line: "A weekly space for young women to be safe and be heard.",
    points: [
      "Designed and delivered weekly safeguarding and wellbeing workshops for groups of [25+ young women], with a [15% improvement in safety outcomes].",
      "Managed a monthly caseload of [10+ vulnerable young people], referring them to mental health and social care services.",
      "Built youth engagement strategies aligned with safeguarding protocols.",
    ],
    methods: ["Safeguarding", "Case management", "Youth engagement"],
    photo: { src: "/photos/workshop-flipchart.jpg", alt: "Young women writing ideas on a large sheet of paper during a workshop", caption: "Workshop session: writing up the group’s ideas.", width: 1170, height: 760, position: "50% 45%" },
  },
  {
    id: "young-mums",
    role: "Health Promotion Volunteer",
    organisation: "Young Mums Support Network",
    period: "October 2024 – April 2025",
    place: "London",
    line: "Health information that young mothers can actually use.",
    points: [
      "Created evidence-based maternal and child health content reaching [2,000+ people] on social media.",
      "Ran fortnightly workshops for [40+ young mothers] on pregnancy, postnatal care and early childhood development.",
      "Worked with a multidisciplinary team to identify service gaps and improve accessibility for vulnerable groups.",
    ],
    methods: ["Health promotion", "Maternal health", "Workshop facilitation"],
    photo: { src: "/photos/workshop-table.jpg", alt: "Four people around a table writing notes during a community discussion", caption: "Community discussion around the table.", width: 1170, height: 478, position: "50% 50%" },
  },
];

export const writing = [
  { title: "Closing the gap: young people’s ideas for HPV vaccination", kind: "Research report", source: "Healthwatch Greenwich", date: "August 2025", href: "https://healthwatchgreenwich.co.uk/news/2025-08-13/closing-gap-hpv-vaccination-young-peoples-ideas-change" },
  { title: "A bright future in the fight against HPV-related cancers", kind: "Article", source: "Healthwatch Greenwich", date: "February 2025", href: "https://healthwatchgreenwich.co.uk/blog/2025-02-24/bright-future-fight-against-hpv-related-cancers" },
  { title: "Young Londoners’ health experiences", kind: "Video", source: "YouTube", date: "", href: "https://www.youtube.com/watch?v=jZTaOhQQ_fk" },
];

export const dissertation = {
  title: "The role of education in shaping attitudes towards HPV vaccination among Nigerian youth",
  context: "BSc, University of Greenwich · Unpublished",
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
    note: "Dissertation on education and attitudes towards HPV vaccination among Nigerian youth.",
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
