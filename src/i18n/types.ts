export type Locale = "de" | "en" | "fa";

export type ProjectId = "ats" | "bonus" | "anpr" | "procurement" | "dms";

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  current?: boolean;
  bullets: string[];
  tech: string[];
}

export interface ProjectCopy {
  title: string;
  category: string;
  summary: string;
  impact: string;
  bullets: string[];
  period: string;
}

export interface SkillGroup {
  title: string;
  caption: string;
  items: string[];
}

export interface Messages {
  meta: { title: string; description: string };
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    contact: string;
  };
  ui: {
    skipToContent: string;
    language: string;
    themeToDark: string;
    themeToLight: string;
    menu: string;
    close: string;
    downloadCv: string;
    downloadCover: string;
    copy: string;
    copied: string;
    present: string;
    filterAll: string;
    repo: string;
    repoSoon: string;
    demo: string;
    featured: string;
    backToTop: string;
    portraitAlt: string;
    externalLink: string;
  };
  hero: {
    availability: string;
    role: string;
    tagline: string;
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    quickFacts: { location: string; relocation: string; permit: string };
    stats: { value: string; label: string }[];
    cardNote: string;
    cardNoteValue: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    quote: string;
    expectationsTitle: string;
    expectations: string[];
    focusTitle: string;
    focus: string[];
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    categories: Record<"all" | "enterprise" | "ai" | "data" | "desktop", string>;
    items: Record<ProjectId, ProjectCopy>;
    note: string;
    stackLabel: string;
    impactLabel: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    groups: SkillGroup[];
    strengthsTitle: string;
    strengths: { title: string; text: string }[];
  };
  education: {
    eyebrow: string;
    title: string;
    degree: {
      title: string;
      school: string;
      period: string;
      grade: string;
      projectLabel: string;
      project: string;
    };
    selfStudy: { title: string; period: string; text: string };
    languagesTitle: string;
    languages: { name: string; level: string; note: string; percent: number }[];
    eligibilityTitle: string;
    eligibility: { label: string; value: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    emailLabel: string;
    phoneLabel: string;
    linkedinLabel: string;
    locationLabel: string;
    locationValue: string;
    ctaEmail: string;
    ctaLinkedin: string;
    mailSubject: string;
    availability: string;
    documentsTitle: string;
  };
  footer: {
    role: string;
    rights: string;
    built: string;
  };
}
