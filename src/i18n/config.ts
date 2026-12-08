// Language settings shared by the app and by the build (vite.config.ts imports this file),
// so it must not use import.meta.env or anything browser-only.

export const LOCALES = ['en', 'ca', 'es', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];

// English lives at the site root; every other language gets its own folder, e.g. /ca/.
export const DEFAULT_LOCALE: Locale = 'en';

export const SITE_URL = 'https://annamaes2002.github.io/anna-marti-portfolio-site/';

export const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);

export const localeSubpath = (locale: Locale) => (locale === DEFAULT_LOCALE ? '' : `${locale}/`);

type LocaleMeta = {
  /** The language's name in that language, as shown in the switcher. */
  nativeName: string;
  ogLocale: string;
  title: string;
  description: string;
  ogDescription: string;
};

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    nativeName: 'English',
    ogLocale: 'en_GB',
    title: 'Anna Martí Estapé · Urban Sustainability & Social Impact',
    description:
      'Anna Martí Estapé, graduate consultant in urban sustainability and social impact. MSc Society, Sustainability and Planning, University of Groningen. Based in Barcelona, Spain.',
    ogDescription:
      'Graduate consultant in urban planning, social impact and sustainability. Based in Barcelona, Spain.',
  },
  ca: {
    nativeName: 'Català',
    ogLocale: 'ca_ES',
    title: 'Anna Martí Estapé · Sostenibilitat urbana i impacte social',
    description:
      'Anna Martí Estapé, consultora júnior en sostenibilitat urbana i impacte social. MSc Society, Sustainability and Planning, Universitat de Groningen. Amb base a Barcelona.',
    ogDescription:
      'Consultora júnior en planificació urbana, impacte social i sostenibilitat. Amb base a Barcelona.',
  },
  es: {
    nativeName: 'Español',
    ogLocale: 'es_ES',
    title: 'Anna Martí Estapé · Sostenibilidad urbana e impacto social',
    description:
      'Anna Martí Estapé, consultora junior en sostenibilidad urbana e impacto social. MSc Society, Sustainability and Planning, Universidad de Groninga. Con base en Barcelona, España.',
    ogDescription:
      'Consultora junior en planificación urbana, impacto social y sostenibilidad. Con base en Barcelona, España.',
  },
  fr: {
    nativeName: 'Français',
    ogLocale: 'fr_FR',
    title: 'Anna Martí Estapé · Durabilité urbaine et impact social',
    description:
      'Anna Martí Estapé, consultante junior en durabilité urbaine et impact social. MSc Society, Sustainability and Planning, Université de Groningue. Basée à Barcelone, Espagne.',
    ogDescription:
      'Consultante junior en urbanisme, impact social et durabilité. Basée à Barcelone, Espagne.',
  },
};
