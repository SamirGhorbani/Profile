import type { Messages } from "./types";

export const de: Messages = {
  meta: {
    title: "Samir Ghorbani — Full-Stack .NET Entwickler",
    description:
      "Portfolio von Samir Ghorbani: Full-Stack-.NET-Entwickler mit über 7 Jahren Erfahrung in ASP.NET Core, Angular und SQL Server. Offen für eine Festanstellung in Deutschland.",
  },
  nav: {
    about: "Über mich",
    experience: "Erfahrung",
    projects: "Projekte",
    skills: "Kenntnisse",
    education: "Ausbildung",
    contact: "Kontakt",
  },
  ui: {
    skipToContent: "Zum Inhalt springen",
    language: "Sprache",
    themeToDark: "Dunkles Design aktivieren",
    themeToLight: "Helles Design aktivieren",
    menu: "Menü öffnen",
    close: "Menü schließen",
    downloadCv: "Lebenslauf (PDF)",
    downloadCover: "Anschreiben (PDF)",
    copy: "Kopieren",
    copied: "Kopiert",
    present: "heute",
    filterAll: "Alle",
    repo: "GitHub",
    repoSoon: "Repository folgt",
    demo: "Live-Demo",
    featured: "Ausgewähltes Projekt",
    backToTop: "Nach oben",
    portraitAlt: "Porträt von Samir Ghorbani",
    externalLink: "Externer Link",
  },
  hero: {
    availability: "Offen für eine Festanstellung in Deutschland",
    role: "Full-Stack .NET Entwickler",
    tagline: "Ich entwickle unternehmenskritische Webanwendungen, die Prozesse messbar beschleunigen.",
    summary:
      "Über 7 Jahre Erfahrung mit ASP.NET Core, C#, Angular und SQL Server — von der Datenbank bis zur Oberfläche. Mein Fokus: wartbare Architektur und echter geschäftlicher Nutzen.",
    primaryCta: "Kontakt aufnehmen",
    secondaryCta: "Lebenslauf ansehen",
    quickFacts: {
      location: "Mashhad, Iran",
      relocation: "Umzug nach Deutschland jederzeit möglich",
      permit: "Blue Card: Beantragung direkt nach Vertrag",
    },
    stats: [
      { value: "7+", label: "Jahre Berufserfahrung" },
      { value: "6.000+", label: "Mitarbeiter im Bonussystem" },
      { value: "60 %", label: "schnellere Rekrutierung" },
      { value: "B2", label: "Deutsch" },
    ],
    cardNote: "Aktuelle Verfügbarkeit",
    cardNoteValue: "Kündigungsfrist: 2 Monate",
  },
  about: {
    eyebrow: "Profil",
    title: "Entwickler mit Blick für das Ganze",
    paragraphs: [
      "Ich bin Full-Stack-.NET-Entwickler mit über sieben Jahren Erfahrung in der Entwicklung unternehmenskritischer Webanwendungen. Ich konzipiere und realisiere Systeme vom Datenmodell und der API bis zur Angular-Oberfläche — mit dem Anspruch, dass sie im Alltag zuverlässig funktionieren.",
      "Meine Arbeit ist dann erfolgreich, wenn Prozesse spürbar besser werden: Ein von mir mitgestaltetes Bewerbermanagementsystem verkürzt die Rekrutierung um 60 % und arbeitet vollständig papierlos. Ein KPI- und Bonusberechnungssystem automatisiert die Vergütung für über 6.000 Mitarbeiter.",
      "Ich suche ein strukturiertes, professionelles und technologisch fortschrittliches Umfeld. Ein Umzug nach Deutschland ist für mich keine Hürde: Ich bin kurzfristig einreisebereit, arbeite aktiv an meinem Deutsch (aktuell B3) und kann die Blue Card unkompliziert direkt nach Erhalt eines Arbeitsvertrags beantragen.",
    ],
    quote:
      "Mein Ziel ist es, mein Wissen in anspruchsvollen Projekten einzubringen — in einem Umfeld, in dem gute Architektur und saubere Umsetzung zählen.",
    expectationsTitle: "Was Sie erwarten können",
    expectations: [
      "Verantwortung für Systeme, die täglich im Produktiveinsatz sind",
      "Saubere Architektur, wartbarer Code und nachvollziehbare Entscheidungen",
      "Schnelle Auffassungsgabe und eine strukturierte, lösungsorientierte Arbeitsweise",
      "Vollständige Bereitschaft zur Relocation und zur aktiven Integration",
    ],
    focusTitle: "Schwerpunkte",
    focus: ["Backend-first Full-Stack", "Prozessautomatisierung", "Clean Architecture", "Datengetriebene Auswertungen"],
  },
  experience: {
    eyebrow: "Werdegang",
    title: "Berufserfahrung",
    intro:
      "Über sieben Jahre Praxis in Produktentwicklung und Digitalisierung — vom Praktikum bis zur Verantwortung für unternehmenskritische Systeme.",
    items: [
      {
        period: "Okt. 2022 — heute",
        role: "Full Stack .NET Entwickler",
        company: "Iran Khodro Khorasan (IKKCO)",
        location: "Mashhad, Iran",
        current: true,
        bullets: [
          "Konzeption und Implementierung eines ganzheitlichen ATS mit kartenbasiertem Workflow, vollständiger Papierlosigkeit und 60 % schnellerer Rekrutierung",
          "Entwicklung eines KI-basierten Kennzeichenerkennungssystems für Fahrzeugprozesse",
          "Aufbau eines KPI- und Bonusberechnungssystems für über 6.000 Mitarbeiter",
          "Full-Stack-Entwicklung mit ASP.NET Core, C#, Entity Framework Core und Angular",
        ],
        tech: ["ASP.NET Core", "C#", "Angular", "EF Core", "SQL Server"],
      },
      {
        period: "Sep. 2019 — Juli 2022",
        role: ".NET Webentwickler",
        company: "Matin Asman Pars (MYCO)",
        location: "Mashhad, Iran",
        bullets: [
          "Backend-Entwicklung mit ASP.NET Core Web API und Entity Framework Core",
          "Entwicklung eines digitalen Beschaffungsworkflows zur Ablösung papierbasierter Freigabeprozesse",
          "Mitarbeit an großen MVC-Projekten und Integration in bestehende Systemlandschaften",
        ],
        tech: ["ASP.NET Core Web API", "EF Core", "ASP.NET MVC", "SQL Server"],
      },
      {
        period: "Sep. 2017 — Juli 2019",
        role: "IT-Spezialist im Militärdienst",
        company: "Mashhad, Iran",
        location: "Mashhad, Iran",
        bullets: [
          "Entwicklung eines Dokumentenmanagementsystems (DMS) mit Windows Forms",
          "Optimierung der Dokumentenverwaltung und Steigerung der Prozesseffizienz",
        ],
        tech: ["Windows Forms", "C#", "SQL Server"],
      },
      {
        period: "Aug. 2015 — Juli 2017",
        role: "Praktikant Webentwicklung",
        company: "Hosh Sabz Iranian",
        location: "Mashhad, Iran",
        bullets: [
          "Mitarbeit an Webprojekten mit ASP.NET und C#",
          "Datenbankentwicklung und Reporting mit SQL Server",
        ],
        tech: ["ASP.NET", "C#", "SQL Server"],
      },
      {
        period: "März 2014 — Juli 2015",
        role: "Selbststudium & eigene Projekte",
        company: "Autodidaktische Weiterbildung",
        location: "Mashhad, Iran",
        bullets: [
          "Vertiefung von C#, ASP.NET und SQL Server anhand eigener Anwendungen",
          "Erste vollständige Webprojekte von der Datenbank bis zum UI",
        ],
        tech: ["C#", "ASP.NET", "SQL Server"],
      },
    ],
  },
  projects: {
    eyebrow: "Projekte",
    title: "Ausgewählte Arbeiten",
    intro:
      "Systeme, die ich konzipiert und umgesetzt habe — mit direktem Einfluss auf Abläufe, Kosten und Entscheidungsqualität.",
    categories: {
      all: "Alle",
      enterprise: "Enterprise",
      ai: "Künstliche Intelligenz",
      data: "Daten & Reporting",
      desktop: "Desktop",
    },
    items: {
      ats: {
        title: "Ganzheitliches Bewerbermanagementsystem",
        category: "Enterprise",
        summary:
          "Kartenbasierte Rekrutierungsplattform, die den gesamten Bewerbungsprozess abbildet — von der Stellenausschreibung bis zur Einstellung, vollständig papierlos.",
        impact: "60 % schnellere Rekrutierung",
        bullets: [
          "Visueller Karten-Workflow für alle Rekrutierungsphasen",
          "Durchgängige Digitalisierung ohne Medienbrüche oder Papierakten",
          "Rollen- und berechtigungsbasierte Prozesse für HR und Fachbereiche",
        ],
        period: "2022 — heute",
      },
      bonus: {
        title: "KPI- & Bonussystem für 6.000+ Mitarbeiter",
        category: "Daten & Reporting",
        summary:
          "Automatisierte Berechnung leistungsbasierter Kennzahlen und Boni — nachvollziehbar, konsistent und skalierbar für den gesamten Standort.",
        impact: "6.000+ Mitarbeiter",
        bullets: [
          "Automatisierte KPI- und Bonusberechnung statt manueller Tabellen",
          "Transparente Auswertungen und Berichte für HR und Management",
          "Konsistente Datenbasis für über 6.000 Mitarbeiter",
        ],
        period: "2023 — heute",
      },
      anpr: {
        title: "KI-basierte Kennzeichenerkennung",
        category: "Künstliche Intelligenz",
        summary:
          "Integration eines KI-gestützten Systems zur Fahrzeugerkennung in die bestehenden Ein- und Ausgangsprozesse des Standorts.",
        impact: "Weniger manuelle Kontrollen",
        bullets: [
          "Automatische Erkennung von Fahrzeugkennzeichen",
          "Anbindung an bestehende Web- und Datenprozesse",
          "Reduktion manueller Prüfaufwände an den Zufahrten",
        ],
        period: "2023 — heute",
      },
      procurement: {
        title: "Digitaler Beschaffungsworkflow",
        category: "Enterprise",
        summary:
          "Webbasierte Plattform zur Digitalisierung von Beschaffungsanträgen, Freigaben und Statusverfolgung über mehrere Abteilungen hinweg.",
        impact: "Papierlose Freigaben",
        bullets: [
          "Digitale Antrags- und Freigabekette mit klaren Zuständigkeiten",
          "Statusverfolgung und nachvollziehbare Historie",
          "API-basierte Backend-Architektur mit Entity Framework Core",
        ],
        period: "2019 — 2022",
      },
      dms: {
        title: "Dokumentenmanagementsystem",
        category: "Desktop",
        summary:
          "Windows-Forms-Anwendung zur strukturierten Verwaltung von Dokumenten und zur Beschleunigung interner Verwaltungsabläufe.",
        impact: "Effizientere Dokumentenprozesse",
        bullets: [
          "Zentrale Dokumentenablage mit Suche und Kategorisierung",
          "Optimierung wiederkehrender Verwaltungsprozesse",
          "Robuste Desktop-Anwendung auf Basis von C# und SQL Server",
        ],
        period: "2017 — 2019",
      },
    },
    note:
      "Weitere Case Studies und GitHub-Repositories werden laufend ergänzt. Aktuell sind die Repository-Links noch nicht veröffentlicht.",
    stackLabel: "Technologien",
    impactLabel: "Wirkung",
  },
  skills: {
    eyebrow: "Kenntnisse",
    title: "Technologie-Stack",
    intro:
      "Ein bewusst breites Fundament mit einem klaren Schwerpunkt: robuste .NET-Backends und durchgängige Webanwendungen.",
    groups: [
      {
        title: "Backend",
        caption: "Schwerpunkt",
        items: ["C#", "ASP.NET Core", "Entity Framework Core", "LINQ", "REST APIs", "ASP.NET MVC", "Clean Architecture"],
      },
      {
        title: "Frontend",
        caption: "Full-Stack",
        items: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
      },
      {
        title: "Datenbanken",
        caption: "Datenmodellierung",
        items: ["Microsoft SQL Server", "Relationale Datenmodelle", "Performance-Tuning"],
      },
      {
        title: "Tools & Reporting",
        caption: "Täglicher Einsatz",
        items: ["Git", "GitLab", "TFS", "Visual Studio", "Tableau", "RDLC Reports"],
      },
    ],
    strengthsTitle: "Arbeitsweise",
    strengths: [
      { title: "Zuverlässig", text: "Verantwortung für Systeme, auf die sich Teams täglich verlassen." },
      { title: "Teamfähig", text: "Enge Zusammenarbeit mit Fachbereichen, HR und Entwicklungsteams." },
      { title: "Schnelle Auffassungsgabe", text: "Neue Technologien und Prozesse werden zügig produktiv genutzt." },
      { title: "Strukturiert", text: "Klare Architektur, nachvollziehbare Entscheidungen, saubere Umsetzung." },
    ],
  },
  education: {
    eyebrow: "Ausbildung",
    title: "Studium & Grundlagen",
    degree: {
      title: "B.Sc. Computer-Ingenieurwesen (Software)",
      school: "Technische Universität Quchan",
      period: "2009 — 2014",
      grade: "Abschlussnote 2,2 (15,95 von 20 Punkten)",
      projectLabel: "Abschlussprojekt",
      project:
        "Entwicklung einer biografischen Webseite zur Verwaltung von Lebensläufen und Erzählungen mit ASP.NET Web Forms und C#.",
    },
    selfStudy: {
      title: "Selbststudium & eigene Projekte",
      period: "2014 — 2015",
      text: "Gezielte Vertiefung von C#, ASP.NET und SQL Server durch eigene, vollständige Webanwendungen — die Basis für den Einstieg in die professionelle Entwicklung.",
    },
    languagesTitle: "Sprachen",
    languages: [
      { name: "Deutsch", level: "B3", note: "Sicheres Arbeiten, Ausbau Richtung C1", percent: 80 },
      { name: "Englisch", level: "A2", note: "Grundkenntnisse, technisches Leseverständnis", percent: 40 },
      { name: "Persisch", level: "Muttersprache", note: "Verhandlungssicher", percent: 100 },
    ],
    eligibilityTitle: "Formalitäten",
    eligibility: [
      { label: "Relocation", value: "Umzug nach Deutschland jederzeit möglich" },
      { label: "Arbeitsvisum", value: "Blue Card direkt nach Vertrag beantragbar" },
      { label: "Kündigungsfrist", value: "2 Monate" },
      { label: "Führerschein", value: "Klasse B" },
    ],
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Lassen Sie uns sprechen",
    text:
      "Sie suchen einen erfahrenen .NET-Entwickler, der Verantwortung übernimmt und Prozesse wirklich voranbringt? Ich freue mich auf Ihre Nachricht — am schnellsten per E-Mail oder LinkedIn.",
    emailLabel: "E-Mail",
    phoneLabel: "Telefon",
    linkedinLabel: "LinkedIn",
    locationLabel: "Standort",
    locationValue: "Mashhad, Iran · umzugsbereit nach Deutschland",
    ctaEmail: "E-Mail schreiben",
    ctaLinkedin: "LinkedIn-Profil",
    mailSubject: "Full-Stack .NET Entwickler — Kontaktaufnahme",
    availability: "Offen für Vollzeitstellen in Deutschland · Umzugsbereit · Kündigungsfrist 2 Monate",
    documentsTitle: "Dokumente",
  },
  footer: {
    role: "Full-Stack .NET Entwickler",
    rights: "Alle Rechte vorbehalten.",
    built: "Entwickelt mit React, TypeScript und Vite.",
  },
};
