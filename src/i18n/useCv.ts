import { asset } from '@/lib/site';
import type { Locale } from './config';
import { useI18n } from './context';

// Files in public/. A language without its own CV links to the English one,
// and the link then says the CV is in English.
const CV_FILES: Partial<Record<Locale, string>> = {
  en: 'anna-marti-estape-cv.pdf',
  ca: 'anna-marti-estape-cv-ca.pdf',
  es: 'anna-marti-estape-cv-es.pdf',
  fr: 'anna-marti-estape-cv-fr.pdf',
};

export const useCv = () => {
  const { locale, t } = useI18n();
  const own = CV_FILES[locale];
  return {
    href: asset(own ?? CV_FILES.en!),
    lang: own ? locale : 'en',
    /** Screen-reader note when the CV isn't in the page's language; empty otherwise. */
    note: own ? '' : t.common.inEnglish,
  };
};
