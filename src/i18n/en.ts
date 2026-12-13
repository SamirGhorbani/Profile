import type { Messages } from "./types";

export const en: Messages = {
  meta: {
    title: "Samir Ghorbani — Full-Stack .NET Developer",
    description:
      "Portfolio of Samir Ghorbani: full-stack .NET developer with 7+ years of experience in ASP.NET Core, Angular and SQL Server. Open to full-time roles in Germany.",
  },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
  },
  ui: {
    skipToContent: "Skip to content",
    language: "Language",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    menu: "Open menu",
    close: "Close menu",
    downloadCv: "Résumé (PDF)",
    downloadCover: "Cover letter (PDF)",
    copy: "Copy",
    copied: "Copied",
    present: "present",
    filterAll: "All",
    repo: "GitHub",
    repoSoon: "Repository coming soon",
    demo: "Live demo",
    featured: "Featured project",
    backToTop: "Back to top",
    portraitAlt: "Portrait of Samir Ghorbani",
    externalLink: "External link",
  },
  hero: {
    availability: "Open to full-time roles in Germany",
    role: "Full-Stack .NET Developer",
    tagline: "I build business-critical web applications that make processes measurably faster.",
    summary:
      "7+ years of experience with ASP.NET Core, C#, Angular and SQL Server — from database design to user interface. My focus: maintainable architecture and real business value.",
    primaryCta: "Get in touch",
    secondaryCta: "View résumé",
    quickFacts: {
      location: "Mashhad, Iran",
      relocation: "Ready to relocate to Germany",
      permit: "EU Blue Card: apply right after signing",
    },
    stats: [
      { value: "7+", label: "years of experience" },
      { value: "6,000+", label: "employees in bonus system" },
      { value: "60%", label: "faster recruitment" },
      { value: "B2", label: "German" },
    ],
    cardNote: "Current availability",
    cardNoteValue: "Notice period: 2 months",
  },
  about: {
    eyebrow: "Profile",
    title: "A developer who sees the bigger picture",
    paragraphs: [
      "I am a full-stack .NET developer with more than seven years of experience building business-critical web applications. I design and deliver systems from the data model and API through to the Angular front end — with the expectation that they work reliably every day.",
      "My work succeeds when processes visibly improve: a recruitment platform I helped design cuts hiring time by 60% and runs completely paperless. A KPI and bonus system automates compensation for more than 6,000 employees.",
      "I am looking for a structured, professional and technologically progressive environment. Relocating to Germany is no obstacle for me: I can move at short notice, I am actively improving my German (currently B2), and I can apply for the EU Blue Card directly once a contract is signed.",
    ],
    quote:
      "I want to bring my knowledge into demanding projects — in an environment where good architecture and clean delivery matter.",
    expectationsTitle: "What you can expect",
    expectations: [
      "Ownership of systems that are in daily production use",
      "Clean architecture, maintainable code and traceable decisions",
      "Fast comprehension and a structured, solution-oriented approach",
      "Full commitment to relocation and active integration",
    ],
    focusTitle: "Focus areas",
    focus: ["Backend-first full-stack", "Process automation", "Clean architecture", "Data-driven reporting"],
  },
  experience: {
    eyebrow: "Career",
    title: "Professional experience",
    intro:
      "More than seven years of hands-on product development and digitalisation — from internship to ownership of business-critical systems.",
    items: [
      {
        period: "Oct 2022 — present",
        role: "Full-Stack .NET Developer",
        company: "Iran Khodro Khorasan (IKKCO)",
        location: "Mashhad, Iran",
        current: true,
        bullets: [
          "Designed and implemented an end-to-end ATS with a card-based workflow, fully paperless operation and 60% faster recruitment",
          "Built an AI-based license plate recognition system for vehicle processes",
          "Created a KPI and bonus calculation system for more than 6,000 employees",
          "Full-stack development with ASP.NET Core, C#, Entity Framework Core and Angular",
        ],
        tech: ["ASP.NET Core", "C#", "Angular", "EF Core", "SQL Server"],
      },
      {
        period: "Sep 2019 — Jul 2022",
        role: ".NET Web Developer",
        company: "Matin Asman Pars (MYCO)",
        location: "Mashhad, Iran",
        bullets: [
          "Backend development with ASP.NET Core Web API and Entity Framework Core",
          "Built a digital procurement workflow replacing paper-based approval processes",
          "Contributed to large MVC projects and integrated them into existing system landscapes",
        ],
        tech: ["ASP.NET Core Web API", "EF Core", "ASP.NET MVC", "SQL Server"],
      },
      {
        period: "Sep 2017 — Jul 2019",
        role: "IT Specialist, military service",
        company: "Mashhad, Iran",
        location: "Mashhad, Iran",
        bullets: [
          "Developed a document management system (DMS) with Windows Forms",
          "Improved document handling and increased process efficiency",
        ],
        tech: ["Windows Forms", "C#", "SQL Server"],
      },
      {
        period: "Aug 2015 — Jul 2017",
        role: "Web Development Intern",
        company: "Hosh Sabz Iranian",
        location: "Mashhad, Iran",
        bullets: [
          "Worked on web projects with ASP.NET and C#",
          "Database development and reporting with SQL Server",
        ],
        tech: ["ASP.NET", "C#", "SQL Server"],
      },
      {
        period: "Mar 2014 — Jul 2015",
        role: "Self-study & personal projects",
        company: "Independent learning",
        location: "Mashhad, Iran",
        bullets: [
          "Deepened C#, ASP.NET and SQL Server skills through personal applications",
          "Built first complete web projects from database to UI",
        ],
        tech: ["C#", "ASP.NET", "SQL Server"],
      },
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: "Selected work",
    intro:
      "Systems I designed and delivered — with a direct impact on workflows, cost and decision quality.",
    categories: {
      all: "All",
      enterprise: "Enterprise",
      ai: "Artificial intelligence",
      data: "Data & reporting",
      desktop: "Desktop",
    },
    items: {
      ats: {
        title: "End-to-end applicant tracking system",
        category: "Enterprise",
        summary:
          "A card-based recruitment platform covering the entire hiring journey — from job posting to onboarding, with zero paper involved.",
        impact: "60% faster recruitment",
        bullets: [
          "Visual card workflow for every recruitment stage",
          "End-to-end digitalisation without media breaks or paper files",
          "Role- and permission-based processes for HR and hiring teams",
        ],
        period: "2022 — present",
      },
      bonus: {
        title: "KPI & bonus system for 6,000+ employees",
        category: "Data & reporting",
        summary:
          "Automated calculation of performance metrics and bonuses — traceable, consistent and scalable across the entire site.",
        impact: "6,000+ employees",
        bullets: [
          "Automated KPI and bonus calculation instead of manual spreadsheets",
          "Transparent reports and analytics for HR and management",
          "A consistent data foundation for more than 6,000 employees",
        ],
        period: "2023 — present",
      },
      anpr: {
        title: "AI-based license plate recognition",
        category: "Artificial intelligence",
        summary:
          "Integration of an AI-driven vehicle recognition system into the site's existing entry and exit processes.",
        impact: "Fewer manual checks",
        bullets: [
          "Automatic detection of vehicle license plates",
          "Integration with existing web and data processes",
          "Reduced manual verification effort at the gates",
        ],
        period: "2023 — present",
      },
      procurement: {
        title: "Digital procurement workflow",
        category: "Enterprise",
        summary:
          "A web platform digitalising purchase requests, approvals and status tracking across multiple departments.",
        impact: "Paperless approvals",
        bullets: [
          "Digital request and approval chain with clear responsibilities",
          "Status tracking and a traceable history",
          "API-first backend architecture with Entity Framework Core",
        ],
        period: "2019 — 2022",
      },
      dms: {
        title: "Document management system",
        category: "Desktop",
        summary:
          "A Windows Forms application for structured document management that accelerated internal administrative workflows.",
        impact: "More efficient document processes",
        bullets: [
          "Central document repository with search and categorisation",
          "Streamlined recurring administrative processes",
          "Robust desktop application built on C# and SQL Server",
        ],
        period: "2017 — 2019",
      },
    },
    note:
      "More case studies and GitHub repositories are being added continuously. Repository links are not public yet.",
    stackLabel: "Technologies",
    impactLabel: "Impact",
  },
  skills: {
    eyebrow: "Skills",
    title: "Technology stack",
    intro:
      "A deliberately broad foundation with a clear centre of gravity: robust .NET backends and end-to-end web applications.",
    groups: [
      {
        title: "Backend",
        caption: "Core strength",
        items: ["C#", "ASP.NET Core", "Entity Framework Core", "LINQ", "REST APIs", "ASP.NET MVC", "Clean Architecture"],
      },
      {
        title: "Frontend",
        caption: "Full-stack",
        items: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
      },
      {
        title: "Databases",
        caption: "Data modelling",
        items: ["Microsoft SQL Server", "Relational data models", "Performance tuning"],
      },
      {
        title: "Tools & reporting",
        caption: "Daily use",
        items: ["Git", "GitLab", "TFS", "Visual Studio", "Tableau", "RDLC Reports"],
      },
    ],
    strengthsTitle: "How I work",
    strengths: [
      { title: "Reliable", text: "Ownership of systems that teams depend on every day." },
      { title: "Collaborative", text: "Close cooperation with business units, HR and engineering teams." },
      { title: "Fast to learn", text: "New technologies and processes are put to productive use quickly." },
      { title: "Structured", text: "Clear architecture, traceable decisions and clean delivery." },
    ],
  },
  education: {
    eyebrow: "Education",
    title: "Studies & foundations",
    degree: {
      title: "B.Sc. Computer Engineering (Software)",
      school: "Quchan University of Technology",
      period: "2009 — 2014",
      grade: "Final grade 2.2 (15.95 out of 20)",
      projectLabel: "Thesis project",
      project:
        "Built a biographical website for managing résumés and life stories using ASP.NET Web Forms and C#.",
    },
    selfStudy: {
      title: "Self-study & personal projects",
      period: "2014 — 2015",
      text: "Focused deepening of C#, ASP.NET and SQL Server through complete personal web applications — the foundation for entering professional development.",
    },
    languagesTitle: "Languages",
    languages: [
      { name: "German", level: "B2", note: "Comfortable working, developing towards C1", percent: 80 },
      { name: "English", level: "A2", note: "Basic knowledge, technical reading", percent: 40 },
      { name: "Persian", level: "Native", note: "Full professional proficiency", percent: 100 },
    ],
    eligibilityTitle: "Formalities",
    eligibility: [
      { label: "Relocation", value: "Ready to move to Germany" },
      { label: "Work visa", value: "EU Blue Card, applicable right after contract" },
      { label: "Notice period", value: "2 months" },
      { label: "Driving licence", value: "Class B" },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk",
    text:
      "Looking for an experienced .NET developer who takes ownership and genuinely moves processes forward? I look forward to hearing from you — email or LinkedIn is fastest.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    linkedinLabel: "LinkedIn",
    locationLabel: "Location",
    locationValue: "Mashhad, Iran · ready to relocate to Germany",
    ctaEmail: "Send an email",
    ctaLinkedin: "LinkedIn profile",
    mailSubject: "Full-Stack .NET Developer — enquiry",
    availability: "Open to full-time roles in Germany · Ready to relocate · 2 months' notice",
    documentsTitle: "Documents",
  },
  footer: {
    role: "Full-Stack .NET Developer",
    rights: "All rights reserved.",
    built: "Built with React, TypeScript and Vite.",
  },
};
