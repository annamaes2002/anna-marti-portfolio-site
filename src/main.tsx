import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import I18nProvider from './i18n/I18nProvider'
import { LOCALE_META } from './i18n/config'
import { loadContent, localeFromPath } from './i18n/context'
import './index.css'

const locale = localeFromPath(window.location.pathname);

// The built pages already have the right language and title; this keeps the dev server in step.
document.documentElement.lang = locale;
document.title = LOCALE_META[locale].title;

loadContent(locale).then((content) => {
  createRoot(document.getElementById("root")!).render(
    <I18nProvider locale={locale} content={content}>
      <App />
    </I18nProvider>
  );
});
