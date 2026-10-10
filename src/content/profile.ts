export type SkillRow = { term: string; detail: string[] };

export const skills: SkillRow[] = [
  { term: "Methods", detail: ["Focus group facilitation", "Interviewing", "Thematic analysis", "Survey development", "Epidemiology"] },
  { term: "Tools", detail: ["SPSS", "Microsoft Excel (Advanced)", "PowerPoint", "Word"] },
  { term: "Languages", detail: ["English (fluent)", "Yoruba (native)"] },
];

export type EducationEntry = { award: string; place: string; period: string; note: string };

export const education: EducationEntry[] = [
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

export type Credential = { name: string; detail: string };

export const credentials: Credential[] = [
  { name: "Student Member, Faculty of Public Health", detail: "Royal Colleges of Physicians, UK · September 2025" },
  { name: "Essential Epidemiologic Tools for Public Health Practice", detail: "Johns Hopkins University" },
  { name: "COVID-19 Contact Tracing", detail: "Johns Hopkins University" },
  { name: "Safeguarding Level 3", detail: "" },
  { name: "Youth Work Essentials", detail: "" },
  { name: "Mental Health Awareness for Professionals", detail: "" },
  { name: "Phlebotomy Competence", detail: "" },
];
