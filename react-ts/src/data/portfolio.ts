import type { Language } from "@/lib/i18n";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  iconUrl: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface TimelineItem {
  period: string;
  title: string;
  institution: string;
  location: string;
  description: string;
  highlights: string[];
  type: "education" | "experience";
}

const PROJECTS_BY_LANG: Record<Language, Project[]> = {
  en: [
    {
      id: "brain-health",
      title: "Brain Health Predictive Modeling",
      description:
        "A team ML challenge using neurological health data. I built and validated Random Forest pipelines to predict clinical outcomes from patient health indicators.",
      tags: [
        "Machine Learning",
        "Random Forest",
        "Random Survival Forest",
        "Python",
        "Jupyter",
        "Scikit-Learn",
      ],
      githubUrl: "https://github.com/TeeGurgler/brain-health-challenge",
      featured: true,
    },
    {
      id: "rhine-swim",
      title: "Rhine Swimability Monte Carlo Simulation",
      description:
        "A model that estimates how many summer days the Rhine in Basel is swimmable, based on 23 years of sensor data. It uses Cholesky decomposition for bivariate normal distributions, MLE for parameter fitting, and 10,000 Monte Carlo runs.",
      tags: [
        "Python",
        "Monte Carlo",
        "Statistical Modeling",
        "NumPy",
        "SciPy",
        "Pandas",
      ],
      githubUrl: "https://github.com/TeeGurgler/wer-mc",
      featured: true,
    },
    {
      id: "tennis-3d",
      title: "Tennis 3D Tracking & Analysis",
      description:
        "Real-time 3D ball and player tracking from stereo camera footage. It calculates trajectories, court bounces, and shot speeds, and displays them in a Streamlit dashboard.",
      tags: [
        "Python",
        "Computer Vision",
        "Stereo Camera",
        "ZED SDK",
        "Streamlit",
      ],
      githubUrl: "https://github.com/TeeGurgler/CDA2-3Da",
      featured: true,
    },
    {
      id: "container-route",
      title: "Container Route Tracking",
      description:
        "A shipping analytics tool that maps container routes and plots temperature and environmental sensor readings along the way.",
      tags: ["Python", "Pandas", "Matplotlib", "Geospatial"],
      githubUrl: "https://github.com/NotSchebs/Cde1-1Da_Challenge_FHNW",
      featured: false,
    },
    {
      id: "power-grid",
      title: "Power Grid Signal Analysis & Reconstruction",
      description:
        "An analysis of Swiss national electricity consumption. I checked for peak-demand aliasing using the Nyquist theorem, looked for periodicity with correlation, and recovered lost peaks via deconvolution.",
      tags: ["Python", "Signal Processing", "SciPy", "NumPy", "Time Series"],
      githubUrl: "https://github.com/TeeGurgler/gbsv-MC1",
      featured: true,
    },
    {
      id: "portfolio",
      title: "My Portfolio",
      description:
        "This site is built with React, TypeScript, and Tailwind CSS, with custom WebGL shaders and particle effects.",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/TeeGurgler/portfoliov2",
      featured: true,
    },
  ],
  de: [
    {
      id: "brain-health",
      title: "Brain Health Predictive Modeling",
      description:
        "Eine Team-ML-Challenge mit neurologischen Gesundheitsdaten. Ich habe Random-Forest-Pipelines entwickelt und validiert, um klinische Verläufe anhand von Gesundheitsindikatoren vorherzusagen.",
      tags: [
        "Machine Learning",
        "Random Forest",
        "Random Survival Forest",
        "Python",
        "Jupyter",
        "Scikit-Learn",
      ],
      githubUrl: "https://github.com/TeeGurgler/brain-health-challenge",
      featured: true,
    },
    {
      id: "rhine-swim",
      title: "Rhein-Schwimmbarkeit (Monte-Carlo-Simulation)",
      description:
        "Ein Modell, das anhand von 23 Jahren Sensordaten schätzt, an wie vielen Sommertagen man in Basel im Rhein schwimmen kann. Es nutzt Cholesky-Zerlegung für bivariate Normalverteilungen, MLE zur Parameterschätzung und 10'000 Monte-Carlo-Durchläufe.",
      tags: [
        "Python",
        "Monte Carlo",
        "Statistical Modeling",
        "NumPy",
        "SciPy",
        "Pandas",
      ],
      githubUrl: "https://github.com/TeeGurgler/wer-mc",
      featured: true,
    },
    {
      id: "tennis-3d",
      title: "Tennis 3D-Tracking & Analyse",
      description:
        "Echtzeit-3D-Tracking von Ball und Spielern aus Stereokamera-Aufnahmen. Berechnet Flugbahnen, Ballaufsprünge und Schlaggeschwindigkeiten und stellt alles in einem Streamlit-Dashboard dar.",
      tags: [
        "Python",
        "Computer Vision",
        "Stereo Camera",
        "ZED SDK",
        "Streamlit",
      ],
      githubUrl: "https://github.com/TeeGurgler/CDA2-3Da",
      featured: true,
    },
    {
      id: "container-route",
      title: "Container-Routen-Tracking",
      description:
        "Ein Analyse-Tool für Schifffahrtsdaten, das Containerrouten auf Karten darstellt und Temperatur- sowie Umweltsensordaten entlang der Strecke plottet.",
      tags: ["Python", "Pandas", "Matplotlib", "Geospatial"],
      githubUrl: "https://github.com/NotSchebs/Cde1-1Da_Challenge_FHNW",
      featured: false,
    },
    {
      id: "power-grid",
      title: "Stromnetz-Signalanalyse & Rekonstruktion",
      description:
        "Eine Analyse des Schweizer Stromverbrauchs. Ich habe mit dem Nyquist-Theorem auf Aliasing bei Lastspitzen geprüft, Periodizitäten per Korrelation untersucht und fehlende Spitzen durch Entfaltung rekonstruiert.",
      tags: ["Python", "Signal Processing", "SciPy", "NumPy", "Time Series"],
      githubUrl: "https://github.com/TeeGurgler/gbsv-MC1",
      featured: true,
    },
    {
      id: "portfolio",
      title: "Mein Portfolio",
      description:
        "Diese Website, gebaut mit React, TypeScript und Tailwind CSS, mit eigenen WebGL-Shadern und Partikeleffekten.",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/TeeGurgler/portfoliov2",
      featured: true,
    },
  ],
};

const SKILL_ITEMS_DATA = {
  dataScience: [
    {
      name: "Python",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "R",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg",
    },
    {
      name: "Pandas",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
    },
    {
      name: "NumPy",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
    },
    {
      name: "Streamlit",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg",
    },
    {
      name: "SQL & PostgreSQL",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
  ],
  web: [
    {
      name: "React",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "TypeScript",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
      name: "JavaScript",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "FastAPI",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    },
    {
      name: "Tailwind CSS",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
  ],
  tools: [
    {
      name: "Docker",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    },
    {
      name: "Git & GitHub",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      name: "Jupyter",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
    },
    {
      name: "Linux / Bash",
      iconUrl:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg",
    },
  ],
};

const SKILL_CATEGORIES_BY_LANG: Record<Language, SkillCategory[]> = {
  en: [
    {
      id: "data-science",
      category: "Data Science",
      description: "Machine learning, statistics, and 3D computer vision.",
      skills: SKILL_ITEMS_DATA.dataScience,
    },
    {
      id: "web-dev",
      category: "Web Development",
      description: "Frontend interfaces, typed JavaScript, and backend APIs.",
      skills: SKILL_ITEMS_DATA.web,
    },
    {
      id: "tools",
      category: "Tools & Infrastructure",
      description: "Containers, version control, notebooks, and the command line.",
      skills: SKILL_ITEMS_DATA.tools,
    },
  ],
  de: [
    {
      id: "data-science",
      category: "Data Science",
      description: "Machine Learning, Statistik und 3D Computer Vision.",
      skills: SKILL_ITEMS_DATA.dataScience,
    },
    {
      id: "web-dev",
      category: "Webentwicklung",
      description: "Frontend-Oberflächen, typisiertes JavaScript und Backend-APIs.",
      skills: SKILL_ITEMS_DATA.web,
    },
    {
      id: "tools",
      category: "Tools & Infrastruktur",
      description: "Container, Versionskontrolle, Notebooks und die Kommandozeile.",
      skills: SKILL_ITEMS_DATA.tools,
    },
  ],
};

const TIMELINE_ITEMS_BY_LANG: Record<Language, TimelineItem[]> = {
  en: [
    {
      period: "2024 – Present",
      title: "BSc Data Science",
      institution: "FHNW University of Applied Sciences",
      location: "Brugg-Windisch, CH",
      description:
        "Studying statistical modeling, machine learning, and how to take data projects from raw data to working software.",
      highlights: [
        "Built projects in 3D computer vision, stereo tracking, and Monte Carlo simulation",
        "Coursework in linear algebra, predictive modeling, and software engineering",
      ],
      type: "education",
    },
    {
      period: "2023 – 2024",
      title: "Legal & Operations Assistant",
      institution: "Advokatur & Rechtsberatung TRIAS AG",
      location: "Basel, CH",
      description:
        "Helped manage cases, automated repetitive office tasks, and kept internal document databases organized.",
      highlights: [
        "Turned stacks of paper case files into searchable digital records",
        "Handled daily client correspondence and prepared legal documents on tight deadlines",
      ],
      type: "experience",
    },
    {
      period: "2020 – 2023",
      title: "Commercial Apprenticeship & Federal Matura (BM1)",
      institution: "Wirtschaftsschule",
      location: "Basel, CH",
      description:
        "Combined a commercial apprenticeship with coursework in business, accounting, and law.",
      highlights: [
        "Learned financial accounting, business operations, contracts, and Swiss law",
        "Graduated with both the Swiss Federal VET Diploma (EFZ) and the Federal Vocational Baccalaureate (BM)",
      ],
      type: "education",
    },
  ],
  de: [
    {
      period: "2024 – Heute",
      title: "BSc Data Science",
      institution: "FHNW Fachhochschule Nordwestschweiz",
      location: "Brugg-Windisch, CH",
      description:
        "Studium mit Fokus auf statistische Modellierung, Machine Learning und den Weg von Rohdaten zu funktionierender Software.",
      highlights: [
        "Projekte in 3D Computer Vision, Stereo-Tracking und Monte-Carlo-Simulation",
        "Module in Linearer Algebra, prädiktiver Modellierung und Software Engineering",
      ],
      type: "education",
    },
    {
      period: "2023 – 2024",
      title: "Kanzlei- & Operations-Mitarbeiter",
      institution: "Advokatur & Rechtsberatung TRIAS AG",
      location: "Basel, CH",
      description:
        "Unterstützung bei der Fallverwaltung, Automatisierung wiederkehrender Büroabläufe und Pflege interner Dokumentendatenbanken.",
      highlights: [
        "Physische Fallakten in durchsuchbare digitale Archive überführt",
        "Tägliche Klientenkorrespondenz geführt und Rechtsschriften unter engen Fristen vorbereitet",
      ],
      type: "experience",
    },
    {
      period: "2020 – 2023",
      title: "Kaufmännische Lehre & Berufsmaturität (BM1)",
      institution: "Wirtschaftsschule",
      location: "Basel, CH",
      description:
        "Duale Ausbildung mit kaufmännischer Praxis und Unterricht in Betriebswirtschaft, Rechnungswesen und Recht.",
      highlights: [
        "Grundlagen in Finanzbuchhaltung, Geschäftsprozessen, Vertragsrecht und Schweizer Recht",
        "Abschluss mit Eidgenössischem Fähigkeitszeugnis (EFZ) und Berufsmaturität (BM)",
      ],
      type: "education",
    },
  ],
};

export function getProjects(lang: Language): Project[] {
  return PROJECTS_BY_LANG[lang];
}

export function getSkillCategories(lang: Language): SkillCategory[] {
  return SKILL_CATEGORIES_BY_LANG[lang];
}

export function getTimelineItems(lang: Language): TimelineItem[] {
  return TIMELINE_ITEMS_BY_LANG[lang];
}

export const PROJECTS = PROJECTS_BY_LANG.en;
export const SKILL_CATEGORIES = SKILL_CATEGORIES_BY_LANG.en;
export const TIMELINE_ITEMS = TIMELINE_ITEMS_BY_LANG.en;
