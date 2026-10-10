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
  /** Short name for the timeline. */
  organisationShort: string;
  /** First month, "YYYY-MM". The displayed period is derived from start and end. */
  start: string;
  /** Last month, "YYYY-MM"; leave out for a role that is current. */
  end?: string;
  place: string;
  /** One plain, CV-true line under the role. */
  line: string;
  points: string[];
  /** Zero or more photographs, shown under the bullets. */
  photos?: ChapterPhoto[];
};

export const chapters: Chapter[] = [
  {
    id: "healthwatch",
    role: "Peer Researcher",
    organisation: "Healthwatch Greenwich & Southeast Cancer Alliance",
    organisationShort: "Healthwatch Greenwich",
    start: "2025-02",
    end: "2025-09",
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
    role: "Public Health Summer Intern",
    organisation: "National Primary Health Care Development Agency (NPHCDA)",
    organisationShort: "NPHCDA",
    start: "2024-06",
    end: "2024-10",
    place: "Abuja, Nigeria",
    line: "Immunisation data for 10,000+ children.",
    points: [
      "Maintained and analysed data from an immunisation tracking system covering [10,000+ children], within a programme that saw a 5% rise in regional vaccination rates.",
      "Prepared data analysis and reports for [3 national rural health campaigns] on preventive care and disease surveillance.",
    ],
  },
  {
    id: "wand",
    role: "Youth Worker",
    organisation: "WAND UK (Women’s Association for Networking and Development)",
    organisationShort: "WAND UK",
    start: "2025-05",
    end: "2025-09",
    place: "London",
    line: "Weekly safeguarding and wellbeing workshops for young women.",
    points: [
      "Designed and delivered weekly safeguarding and wellbeing workshops for groups of [25+ young women], with a [15% improvement in safety outcomes].",
      "Managed a monthly caseload of [10+ vulnerable young people], referring them to mental health and social care services.",
      "Built youth engagement strategies aligned with safeguarding protocols.",
    ],
    photos: [
      {
        src: "/photos/workshop-flipchart.jpg",
        alt: "Young women writing ideas on a large sheet of paper during a workshop",
        caption: "A WAND UK workshop: writing up the group’s ideas.",
        width: 1170,
        height: 760,
        position: "50% 45%",
      },
      {
        src: "/photos/workshop-table.jpg",
        alt: "Four people around a table writing notes during a community discussion",
        caption: "A WAND UK workshop: discussion around the table.",
        width: 1170,
        height: 478,
        position: "50% 50%",
      },
    ],
  },
  {
    id: "young-mums",
    role: "Work Placement, Health Promotion",
    organisation: "Young Mums Support Network",
    organisationShort: "Young Mums Support Network",
    start: "2024-09",
    end: "2025-06",
    place: "London",
    line: "Maternal and child health content for young mothers.",
    points: [
      "Created evidence-based maternal and child health content reaching [2,000+ people] on social media.",
      "Ran fortnightly workshops for [40+ young mothers] on pregnancy, postnatal care and early childhood development.",
    ],
  },
  {
    id: "lewisham",
    role: "Learning Support Assistant",
    organisation: "Lewisham College, Additional Learning Support",
    organisationShort: "Lewisham College",
    start: "2026-02",
    place: "London",
    line: "One-to-one and small-group support for students with additional learning needs.",
    points: [
      "Provide one-to-one and small-group support to students with additional learning needs, helping them access the curriculum and work more independently in lessons.",
      "Adapt learning materials and support strategies with teaching staff to match each student’s individual needs and support plan.",
      "Promote student wellbeing and engagement, following safeguarding procedures and referring concerns to the appropriate college teams.",
    ],
  },
];
