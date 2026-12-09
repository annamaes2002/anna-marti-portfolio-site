import { useState } from 'react';
import { Check, Copy, Download, Linkedin } from 'lucide-react';
import { EMAIL, LINKEDIN_URL } from '@/lib/site';
import { useCv } from '@/i18n/useCv';
import { useI18n } from '@/i18n/context';

const Contact = () => {
  const { t } = useI18n();
  const cv = useCv();
  const [copied, setCopied] = useState(false);

  // mailto: does nothing for visitors without an email app, so copying is the dependable fallback.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t.contact.copyPrompt, EMAIL);
    }
  };

  return (
    <>
      <section id="contact" aria-labelledby="contact-heading" className="bg-ink py-14 text-white md:py-20">
        <div className="container max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sage">{t.nav.sections.contact}</p>
          <h2 id="contact-heading" className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-5 max-w-prose text-lg leading-relaxed text-white/80">{t.contact.text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 whitespace-nowrap sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              <span aria-live="polite">{copied ? t.contact.copied : t.contact.copyEmail}</span>
            </button>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
              <span className="sr-only"> {t.common.opensInNewTab}</span>
            </a>
            <a
              href={cv.href}
              download
              hrefLang={cv.lang}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              <Download size={18} aria-hidden="true" />
              {t.common.downloadCv}
              {cv.note && <span className="sr-only"> {cv.note}</span>}
            </a>
          </div>
        </div>
      </section>
      <footer className="bg-ink pb-8 text-center text-sm text-white/70">
        <div className="container border-t border-white/10 pt-8">
          © {new Date().getFullYear()} Anna Martí Estapé
        </div>
      </footer>
    </>
  );
};

export default Contact;
