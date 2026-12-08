import { useMemo, type ReactNode } from 'react';
import type { Locale } from './config';
import { I18nContext, type I18n } from './context';
import type { Content } from './types';

type Props = { locale: Locale; content: Content; children: ReactNode };

const I18nProvider = ({ locale, content, children }: Props) => {
  const value = useMemo<I18n>(() => {
    // Formatting the month on its own gives the stand-alone form ("oct.", not "d’oct.").
    const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
    const number = new Intl.NumberFormat(locale);
    return {
      locale,
      t: content,
      formatMonth: (yearMonth) => {
        const [year, monthIndex] = yearMonth.split('-').map(Number);
        return `${month.format(new Date(Date.UTC(year, monthIndex - 1, 1)))} ${year}`;
      },
      formatNumber: (n) => number.format(n),
    };
  }, [locale, content]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export default I18nProvider;
