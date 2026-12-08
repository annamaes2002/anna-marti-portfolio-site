import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_META,
  SITE_URL,
  localeSubpath,
  type Locale,
} from "./src/i18n/config";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Rewrites the built index.html for one language: lang attribute, title, description,
// social-preview tags, canonical URL, and hreflang links to every other language.
const localizeHtml = (html: string, locale: Locale) => {
  const meta = LOCALE_META[locale];
  const replacements: [RegExp, string][] = [
    [/<html lang="[^"]*">/, `<html lang="${locale}">`],
    [/<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`],
    [/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeHtml(meta.description)}" />`],
    [/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(meta.title)}" />`],
    [/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeHtml(meta.ogDescription)}" />`],
    [/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${SITE_URL}${localeSubpath(locale)}" />`],
  ];
  for (const [pattern, replacement] of replacements) {
    if (!pattern.test(html)) throw new Error(`localized pages: ${pattern} not found in index.html`);
    html = html.replace(pattern, replacement);
  }

  const head = [
    `<link rel="canonical" href="${SITE_URL}${localeSubpath(locale)}" />`,
    ...LOCALES.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}${localeSubpath(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}" />`,
    `<meta property="og:locale" content="${meta.ogLocale}" />`,
    ...LOCALES.filter((l) => l !== locale).map(
      (l) => `<meta property="og:locale:alternate" content="${LOCALE_META[l].ogLocale}" />`
    ),
  ];
  return html.replace("</head>", `  ${head.join("\n    ")}\n  </head>`);
};

// Builds one real HTML page per language (/, /ca/, /es/, /fr/), so search engines and link
// previews see each language's own title and description without running any JavaScript.
const localizedPages = (): Plugin => ({
  name: "localized-pages",
  apply: "build",
  enforce: "post",
  generateBundle(_, bundle) {
    const index = bundle["index.html"];
    if (!index || index.type !== "asset") return this.error("index.html was not in the bundle");
    const html = String(index.source);
    index.source = localizeHtml(html, DEFAULT_LOCALE);
    for (const locale of LOCALES) {
      if (locale === DEFAULT_LOCALE) continue;
      this.emitFile({ type: "asset", fileName: `${localeSubpath(locale)}index.html`, source: localizeHtml(html, locale) });
    }
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages serves this repo at https://annamaes2002.github.io/anna-marti-portfolio-site/
  base: "/anna-marti-portfolio-site/",
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        notFound: path.resolve(__dirname, "404.html"),
      },
    },
  },
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), localizedPages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
