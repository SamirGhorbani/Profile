import type { ProjectId } from "../i18n/types";

export const profile = {
  name: "Samir Ghorbani",
  nameFa: "سمیر قربانی",
  email: "samirghorbani1991@gmail.com",
  phone: "+98 915 046 8698",
  phoneHref: "+989150468698",
  linkedin: "https://www.linkedin.com/in/samir-ghorbani",
  location: "Mashhad, Iran",
  avatar: "images/samir-portrait.jpg",
  cv: "documents/Samir-Ghorbani-CV-DE.pdf",
  coverLetter: "documents/Samir-Ghorbani-Cover-Letter-DE.pdf",
};

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

interface ProjectMeta {
  id: ProjectId;
  tech: string[];
  github: string | null;
  demo: string | null;
  category: "enterprise" | "ai" | "data" | "desktop";
  featured?: boolean;
}

export const projectMeta: ProjectMeta[] = [
  {
    id: "ats",
    tech: ["ASP.NET Core", "C#", "Angular", "EF Core", "SQL Server"],
    github: null,
    demo: null,
    category: "enterprise",
    featured: true,
  },
  {
    id: "bonus",
    tech: ["C#", "SQL Server", "RDLC", "Tableau"],
    github: null,
    demo: null,
    category: "data",
  },
  {
    id: "anpr",
    tech: ["ASP.NET Core", "C#", "AI / ANPR", "SQL Server"],
    github: null,
    demo: null,
    category: "ai",
  },
  {
    id: "procurement",
    tech: ["ASP.NET Core Web API", "EF Core", "SQL Server", "MVC"],
    github: null,
    demo: null,
    category: "enterprise",
  },
  {
    id: "dms",
    tech: ["Windows Forms", "C#", "SQL Server"],
    github: null,
    demo: null,
    category: "desktop",
  },
];
