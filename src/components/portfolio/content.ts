export const contact = {
  email: "daudsoffiyah808@gmail.com",
  phone: { label: "+44 7462 264362", href: "tel:+447462264362" },
  linkedin: "https://www.linkedin.com/in/soffiyah-daud-9baaa722b/",
};

export const publications = [
  { title: "Closing the gap: young people’s ideas for HPV vaccination", kind: "Research report", date: "August 2025", href: "https://healthwatchgreenwich.co.uk/news/2025-08-13/closing-gap-hpv-vaccination-young-peoples-ideas-change" },
  { title: "A bright future in the fight against HPV-related cancers", kind: "Article", date: "February 2025", href: "https://healthwatchgreenwich.co.uk/blog/2025-02-24/bright-future-fight-against-hpv-related-cancers" },
];

export type Project = {
  id: string; title: string; organization: string; role: string; period: string;
  image: string; alt: string; caption: string; description: string; contribution: string;
  evidence: { value: string; label: string }[]; methods: string[]; detail: string; href?: string;
};

export const projects: Project[] = [
  {
    id: "hpv-research", title: "Understanding the barriers to HPV vaccination.",
    organization: "Healthwatch Greenwich", role: "Peer Researcher", period: "From February 2025",
    image: "/healthwatch_team_sofiat.jpg", alt: "Sofiat with the Healthwatch Greenwich team at a community event", caption: "With the Healthwatch Greenwich team",
    description: "How can health services better understand young people’s experiences of HPV vaccination?",
    contribution: "I gathered community perspectives through focus groups and interviews, then used thematic analysis to inform public health recommendations.",
    evidence: [{ value: "12", label: "focus groups" }, { value: "30+", label: "individual interviews" }],
    methods: ["Qualitative research", "Thematic analysis", "Community engagement"],
    detail: "As a Peer Researcher with Healthwatch Greenwich and Southeast Cancer Alliance, I worked with diverse community members and contributed culturally tailored education materials across three campaigns. The published report shares the wider project’s findings and young people’s ideas for change.",
    href: publications[0].href,
  },
  {
    id: "youth-wellbeing", title: "Space to ask. Support to grow.",
    organization: "WAND UK", role: "Youth Worker", period: "From May 2025",
    image: "/sofiat_group_work.jpg", alt: "Sofiat participating in a community health workshop", caption: "Community workshop",
    description: "Safeguarding and wellbeing support for young women, connecting them with mental health and social care information.",
    contribution: "I design and deliver weekly workshops and provide case management support for vulnerable young people.",
    evidence: [{ value: "25+", label: "young women per group" }, { value: "Weekly", label: "workshop delivery" }],
    methods: ["Youth engagement", "Safeguarding"],
    detail: "My work includes youth engagement strategies aligned with safeguarding protocols, helping young women access wellbeing information and appropriate support.",
  },
  {
    id: "maternal-health", title: "Making health information feel human.",
    organization: "Young Mums Support Network", role: "Health Promotion Volunteer", period: "October 2024–April 2025",
    image: "/sofiat_group_work_two.jpg", alt: "Sofiat taking part in a community discussion group", caption: "Community work",
    description: "Practical education for young mothers, covering pregnancy, postnatal care and early childhood development.",
    contribution: "I created evidence-based health materials and facilitated regular support workshops for young mothers.",
    evidence: [{ value: "40+", label: "young mothers supported" }, { value: "Bi-weekly", label: "support workshops" }],
    methods: ["Health literacy", "Maternal health"],
    detail: "I worked with a multidisciplinary team to identify service gaps and improve programme accessibility, alongside distributing maternal and child health education materials.",
  },
];
