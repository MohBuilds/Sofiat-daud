export type WritingItem = {
  title: string;
  kind: string;
  source: string;
  /** Leave empty when there is no date. */
  date: string;
  href: string;
};

export const writing: WritingItem[] = [
  {
    title: "Closing the gap: young people’s ideas for HPV vaccination",
    kind: "Research report",
    source: "Healthwatch Greenwich",
    date: "August 2025",
    href: "https://healthwatchgreenwich.co.uk/news/2025-08-13/closing-gap-hpv-vaccination-young-peoples-ideas-change",
  },
  {
    title: "A bright future in the fight against HPV-related cancers",
    kind: "Article",
    source: "Healthwatch Greenwich",
    date: "February 2025",
    href: "https://healthwatchgreenwich.co.uk/blog/2025-02-24/bright-future-fight-against-hpv-related-cancers",
  },
  {
    title: "Young Londoners’ health experiences",
    kind: "Video",
    source: "YouTube",
    date: "",
    href: "https://www.youtube.com/watch?v=jZTaOhQQ_fk",
  },
];

// Every statement below is taken from the dissertation itself (May 2025): abstract, 1.6, 2.2-2.6, 3.1-3.3, 5.1 and 6.
export const dissertation = {
  title: "The Role of Education in Shaping Attitudes towards HPV Vaccination among Nigerian Youths",
  context: "BSc dissertation, University of Greenwich. A literature review, so no new data were collected. The full text is available on request.",
  question: "How does the level of formal education influence Nigerian young adults’ perceptions of HPV vaccination?",
  method:
    "Peer-reviewed studies from 2018 to 2024, drawn from five databases and by snowballing. Sixteen articles were appraised with the CASP and JBI checklists and analysed thematically through the Health Belief Model.",
  findings: [
    "Formal education improved HPV knowledge and acceptance of the vaccine.",
    "Cultural misconceptions and gender norms, such as the belief that the vaccine encourages promiscuity, weakened education efforts.",
    "School- and community-based interventions were the most effective.",
    "Gaps in policy and health infrastructure, such as vaccine supply and teacher training, limited education’s impact.",
  ],
  recommendation:
    "Put HPV education in school curricula and community health services, use culturally sensitive messaging, and involve religious and community leaders.",
  limits: "The literature leaned towards southern Nigeria, relied mostly on short-term studies and often used self-reported data.",
};
