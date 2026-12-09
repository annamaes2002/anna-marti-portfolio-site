import { Download, Linkedin, Mail, MapPin } from 'lucide-react';
import { asset, LINKEDIN_URL } from '@/lib/site';
import { useCv } from '@/i18n/useCv';
import { useI18n } from '@/i18n/context';
import Section from '@/components/Section';
import { FeaturedEndorsement } from '@/components/Endorsement';

const Hero = () => {
  const { t } = useI18n();
  const cv = useCv();

  return (
    <>
      <section id="top" className="bg-paper pt-24 pb-14 md:pt-28 md:pb-16">
        <div className="container grid items-center gap-12 md:grid-cols-[1.6fr_1fr] md:gap-12">
          <div className="motion-safe:animate-fade-in">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">{t.hero.role}</p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Anna Martí Estapé
            </h1>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink-muted sm:text-xl">{t.hero.tagline}</p>
            <p className="mt-5 flex items-center gap-2 text-ink-muted">
              <MapPin size={18} aria-hidden="true" />
              {t.hero.location}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md bg-forest px-5 py-3 font-medium text-white transition-colors hover:bg-forest-dark"
              >
                <Mail size={18} aria-hidden="true" />
                {t.hero.getInTouch}
              </a>
              <a
                href={cv.href}
                download
                hrefLang={cv.lang}
                className="inline-flex items-center gap-2 rounded-md border border-forest px-5 py-3 font-medium text-forest transition-colors hover:bg-sage-light"
              >
                <Download size={18} aria-hidden="true" />
                {t.common.downloadCv}
                {cv.note && <span className="sr-only"> {cv.note}</span>}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md px-5 py-3 font-medium text-ink-muted transition-colors hover:text-forest"
              >
                <Linkedin size={18} aria-hidden="true" />
                LinkedIn
                <span className="sr-only"> {t.common.opensInNewTab}</span>
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xs motion-safe:animate-fade-in">
            <img
              src={asset('images/anna-marti-estape.png')}
              alt={t.hero.portraitAlt}
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lg ring-1 ring-line"
            />
          </div>
        </div>
      </section>

      <Section id="about" eyebrow={t.nav.sections.about} title={t.about.title}>
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="max-w-prose space-y-4 text-justify hyphens-auto text-lg leading-relaxed text-ink-muted">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="h-fit divide-y divide-line rounded-xl border border-line bg-paper">
            {t.about.facts.map((fact) => (
              <div key={fact.label} className="px-6 py-4">
                <dt className="text-sm font-medium text-ink-muted">{fact.label}</dt>
                <dd className="mt-1 font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <FeaturedEndorsement />
      </Section>
    </>
  );
};

export default Hero;
