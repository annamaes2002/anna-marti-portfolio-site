// The shape every language file must fill in. TypeScript reports any missing or extra text,
// so a language can't silently fall behind when the English content changes.
//
// Names that are official titles (degrees, courses, theses, reports, conferences) are not here:
// they stay as they are in every language and live with the data in the components.

export type SectionId = 'about' | 'skills' | 'education' | 'experience' | 'projects' | 'contact';

export type PlaceId = 'groningen' | 'upf' | 'geneva';

export type CourseId =
  | 'impactAssessment'
  | 'livingLabCourse'
  | 'revitalisingNeighbourhoods'
  | 'reinventingPlanning'
  | 'statistics'
  | 'researchMethods'
  | 'urbanismPlanning'
  | 'peoplePlaceCulture'
  | 'legalFoundations'
  | 'geography'
  | 'dataAnalysis'
  | 'economics'
  | 'environmentalLaw'
  | 'metropole';

export type ExperienceId = 'secretary' | 'hospitality' | 'translator';

export type ProjectId =
  | 'mscDissertation'
  | 'preMscDissertation'
  | 'bscDissertation'
  | 'livingLab'
  | 'sneek'
  | 'placemaking'
  | 'alpineBiodiversity';

export type FigureId = 'finalDesignMap' | 'accessPointsMap' | 'soundmaps' | 'trifoldOutside' | 'trifoldInside';

type LevelRow = { name: string; level: string };

export type Content = {
  common: {
    skipToContent: string;
    downloadCv: string;
    /** Added after links to documents that only exist in English. Empty in English. */
    inEnglish: string;
    opensInNewTab: string;
  };
  places: Record<PlaceId, { name: string; country: string }>;
  nav: {
    label: string;
    /** Used both in the menu and as each section's small heading. */
    sections: Record<SectionId, string>;
    openMenu: string;
    closeMenu: string;
  };
  languageSwitcher: { label: string };
  hero: {
    role: string;
    tagline: string;
    location: string;
    getInTouch: string;
    portraitAlt: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  /** Labels around the quotes from the letter of recommendation (the quotes stay in English). */
  endorsement: {
    label: string;
    /** Followed by the programme name and the university. */
    role: string;
    thesisSupervisor: string;
    readLetter: string;
  };
  skills: {
    title: string;
    languagesTitle: string;
    languages: LevelRow[];
    technicalTitle: string;
    technical: LevelRow[];
    competenciesTitle: string;
    competencies: string[];
    otherTitle: string;
    other: string[];
  };
  education: {
    title: string;
    finalGrade: (grade: string) => string;
    dissertation: string;
    supervisor: string;
    seeProject: string;
    selectedCourses: string;
    exchange: string;
    exchangeName: string;
    showMore: string;
    showLess: string;
    mscFocus: string;
    courses: Record<CourseId, string>;
  };
  experience: {
    title: string;
    items: Record<
      ExperienceId,
      { title: string; company?: string; type: string; location: string; points: string[] }
    >;
  };
  projects: {
    title: string;
    dissertations: string;
    academicProjects: string;
    conferences: string;
    readDocument: string;
    openInNewTab: string;
    methodsLabel: string;
    items: Record<ProjectId, { label: string; context: string; summary: string; methods: string[] }>;
    figures: Record<FigureId, { alt: string; caption: string }>;
  };
  contact: {
    title: string;
    text: string;
    copyEmail: string;
    copied: string;
    copyPrompt: string;
  };
};
