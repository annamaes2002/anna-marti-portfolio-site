import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LOCALES, LOCALE_META, type Locale } from '@/i18n/config';
import { localeHref, useI18n } from '@/i18n/context';

// Each language is a real page, so the options are plain links: they work without JavaScript,
// can be opened in a new tab, and search engines can follow them.
const LanguageSwitcher = () => {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // Keep the reader on the same section when they switch language.
  const keepSection = (target: Locale) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = localeHref(target) + window.location.hash;
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-11 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-forest"
      >
        <Globe size={16} aria-hidden="true" />
        <span aria-hidden="true">{locale.toUpperCase()}</span>
        <span className="sr-only">
          {t.languageSwitcher.label}: {LOCALE_META[locale].nativeName}
        </span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <ul
          id={listId}
          className="absolute right-0 mt-1 w-40 overflow-hidden rounded-lg border border-line bg-white py-1 shadow-lg"
        >
          {LOCALES.map((l) => {
            const current = l === locale;
            return (
              <li key={l}>
                <a
                  href={localeHref(l)}
                  hrefLang={l}
                  lang={l}
                  aria-current={current ? 'page' : undefined}
                  onClick={keepSection(l)}
                  className={`flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-sage-light ${
                    current ? 'font-semibold text-forest' : 'text-ink'
                  }`}
                >
                  {LOCALE_META[l].nativeName}
                  {current && <Check size={16} aria-hidden="true" />}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher;
