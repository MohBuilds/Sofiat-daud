// Fieldwork chapters, from the CV. Wrap a figure in [square brackets] and it is rendered as a highlighted "code".

export type ChapterPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  position?: string;
};

export type Chapter = {
  id: string;
  role: string;
  organisation: string;
  period: string;
  place: string;
  /** One plain, CV-true line under the role. */
  line: string;
  points: string[];
  photo?: ChapterPhoto;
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
    photo: {
      src: "/photos/workshop-flipchart.jpg",
      alt: "Young women writing ideas on a large sheet of paper during a workshop",
      caption: "Workshop session: writing up the group’s ideas.",
      width: 1170,
      height: 760,
      position: "50% 45%",
    },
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
    photo: {
      src: "/photos/workshop-table.jpg",
      alt: "Four people around a table writing notes during a community discussion",
      caption: "Community discussion around the table.",
      width: 1170,
      height: 478,
      position: "50% 50%",
    },
  },
];
