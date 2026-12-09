import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { useCv } from '@/i18n/useCv';
import { useI18n } from '@/i18n/context';
import type { SectionId } from '@/i18n/types';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const SECTION_IDS: SectionId[] = ['about', 'skills', 'education', 'experience', 'projects', 'contact'];

const Navigation = () => {
  const { t } = useI18n();
  const cv = useCv();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // A section counts as active when it crosses a band near the top of the viewport.
      { rootMargin: '-30% 0px -60% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `text-sm font-medium transition-colors hover:text-forest ${
      active === id ? 'text-forest' : 'text-ink-muted'
    }`;

  const cvLink = (className: string) => (
    <a href={cv.href} download hrefLang={cv.lang} className={className}>
      <Download size={16} aria-hidden="true" />
      {t.common.downloadCv}
      {cv.note && <span className="sr-only"> {cv.note}</span>}
    </a>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <nav className="container flex h-16 items-center justify-between gap-4" aria-label={t.nav.label}>
        <a href="#top" className="shrink-0 font-serif text-lg font-semibold text-ink">
          Anna Martí Estapé
        </a>

        <div className="flex items-center gap-1 xl:gap-3">
          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {SECTION_IDS.map((id) => (
              <a key={id} href={`#${id}`} className={linkClass(id)} aria-current={active === id ? 'true' : undefined}>
                {t.nav.sections[id]}
              </a>
            ))}
            {cvLink(
              'inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-forest px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-forest-dark'
            )}
          </div>

          <LanguageSwitcher />

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white lg:hidden">
          <div className="container flex flex-col py-2">
            {SECTION_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`py-3 ${linkClass(id)}`}
              >
                {t.nav.sections[id]}
              </a>
            ))}
            {cvLink(
              'my-3 inline-flex items-center justify-center gap-2 rounded-md bg-forest px-4 py-3 text-sm font-medium text-white'
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
