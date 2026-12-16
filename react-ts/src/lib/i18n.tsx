import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "en" | "de";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem("portfolio-lang");
  if (saved === "en" || saved === "de") return saved;
  return window.navigator.language.toLowerCase().startsWith("de") ? "de" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("portfolio-lang", lang);
  }, [lang]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === "en" ? "de" : "en"));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

export const UI_COPY = {
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      skills: "Skills",
      timeline: "Timeline",
      contact: "Contact",
    },
    hero: {
      bio: "I study Data Science at FHNW. Most of my time goes into machine learning, 3D computer vision, and statistical modeling.",
      seeProjects: "See Projects",
      github: "GitHub",
    },
    projects: {
      badge: "Selected Work",
      title: "Projects",
      subtitle:
        "A few things I've built, from ML models and 3D tracking pipelines to signal analysis.",
      viewOnGithub: "View on GitHub",
    },
    skills: {
      badge: "Toolkit",
      title: "Tools & Languages",
      subtitle:
        "What I reach for when analyzing data, training models, and building data tools.",
    },
    timeline: {
      badge: "Background",
      title: "Experience & Education",
      subtitle:
        "I started in business and legal operations before moving into data science and software.",
    },
    footer: {
      status: "Open to projects and Data Science roles",
      headline: "Want to work together?",
      subtitle:
        "If you have a project, a role, or just want to chat about data science, send me an email or check out my GitHub.",
      emailMe: "Email me",
      downloadCv: "Download CV",
      builtWith: "Built with React, TypeScript, and Tailwind CSS.",
      location: "Dornach, Switzerland",
    },
  },
  de: {
    nav: {
      home: "Start",
      projects: "Projekte",
      skills: "Skills",
      timeline: "Werdegang",
      contact: "Kontakt",
    },
    hero: {
      bio: "Ich studiere Data Science an der FHNW. Die meiste Zeit beschäftige ich mich mit Machine Learning, 3D Computer Vision und statistischer Modellierung.",
      seeProjects: "Projekte ansehen",
      github: "GitHub",
    },
    projects: {
      badge: "Ausgewählte Arbeiten",
      title: "Projekte",
      subtitle:
        "Ein paar Dinge, die ich gebaut habe: von ML-Modellen und 3D-Tracking bis zur Signalanalyse.",
      viewOnGithub: "Auf GitHub ansehen",
    },
    skills: {
      badge: "Werkzeugkasten",
      title: "Tools & Sprachen",
      subtitle:
        "Was ich nutze, um Daten auszuwerten, Modelle zu trainieren und Daten-Tools zu bauen.",
    },
    timeline: {
      badge: "Werdegang",
      title: "Erfahrung & Ausbildung",
      subtitle:
        "Vor meinem Wechsel in Data Science und Software war ich im kaufmännischen Bereich und in einer Anwaltskanzlei tätig.",
    },
    footer: {
      status: "Offen für Projekte und Data-Science-Stellen",
      headline: "Lust auf eine Zusammenarbeit?",
      subtitle:
        "Wenn du ein Projekt, eine Stelle oder einfach Lust auf ein Gespräch über Data Science hast, schreib mir eine E-Mail oder schau auf meinem GitHub vorbei.",
      emailMe: "E-Mail schreiben",
      downloadCv: "CV herunterladen",
      builtWith: "Gebaut mit React, TypeScript und Tailwind CSS.",
      location: "Dornach, Schweiz",
    },
  },
} as const;
