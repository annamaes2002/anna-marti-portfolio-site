import { createContext, useContext } from 'react';
import { DEFAULT_LOCALE, isLocale, localeSubpath, type Locale } from './config';
import type { Content } from './types';

/** The page address for a language, e.g. /anna-marti-portfolio-site/ca/. */
export const localeHref = (locale: Locale) => `${import.meta.env.BASE_URL}${localeSubpath(locale)}`;

/** Reads the language from the first folder after the site's base path. */
export const localeFromPath = (pathname: string): Locale => {
  const base = import.meta.env.BASE_URL;
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : '';
  const first = rest.split('/')[0];
  return isLocale(first) ? first : DEFAULT_LOCALE;
};

// Each language is its own chunk, so visitors only download the text for the page they open.
const loaders: Record<Locale, () => Promise<{ default: Content }>> = {
  en: () => import('./locales/en'),
  ca: () => import('./locales/ca'),
  es: () => import('./locales/es'),
  fr: () => import('./locales/fr'),
};

export const loadContent = async (locale: Locale) => (await loaders[locale]()).default;

export type I18n = {
  locale: Locale;
  t: Content;
  /** "2024-10" → "Oct 2024", "oct. 2024", … in the page's language. */
  formatMonth: (yearMonth: string) => string;
  /** 7.6 → "7.6" in English, "7,6" in Catalan, Spanish and French. */
  formatNumber: (value: number) => string;
};

export const I18nContext = createContext<I18n | null>(null);

export const useI18n = () => {
  const i18n = useContext(I18nContext);
  if (!i18n) throw new Error('useI18n must be used inside <I18nProvider>');
  return i18n;
};
