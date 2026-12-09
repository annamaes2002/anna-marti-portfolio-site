import { FileText } from 'lucide-react';
import { asset } from '@/lib/site';
import { useI18n } from '@/i18n/context';

// Quotes from the letter of recommendation by Anna's MSc thesis supervisor. They are her words,
// so they stay in English on every language page; only the labels around them are translated.
// The published letter has her phone number, email and signature blurred.
const AUTHOR = 'Gwenda van der Vaart, PhD';
const LETTER = asset('pdfs/recommendation_letter.pdf');

const QUOTES = {
  general:
    'I am confident that Anna would be an asset to any organization seeking to strengthen its stakeholder engagement and to work more meaningfully with communities.',
  thesis:
    'Anna’s thesis highlights her capacity to engage critically with complex issues while also offering practical recommendations for community-based planning practices.',
};

/** The main quote, shown after the About text, with the author's role and a link to the letter. */
export const FeaturedEndorsement = () => {
  const { t } = useI18n();
  const e = t.endorsement;

  return (
    <figure className="mt-12 max-w-3xl border-l-4 border-forest pl-6 md:pl-8">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">{e.label}</p>
      <blockquote lang="en" className="mt-4 font-serif text-xl leading-snug text-ink md:text-2xl">
        <p>“{QUOTES.general}”</p>
      </blockquote>
      <figcaption className="mt-5 text-ink-muted">
        <span className="font-semibold text-ink">{AUTHOR}</span>
        <span className="block text-sm">
          {e.role} <span lang="en">Society, Sustainability and Planning</span>, {t.places.groningen.name}
        </span>
        <a
          href={LETTER}
          target="_blank"
          rel="noopener noreferrer"
          hrefLang="en"
          className="mt-4 inline-flex items-start gap-2 font-medium text-forest underline-offset-4 hover:underline"
        >
          <FileText size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>
            {e.readLetter}
            {t.common.inEnglish && <span className="font-normal text-ink-muted"> {t.common.inEnglish}</span>}
            <span className="sr-only"> {t.common.opensInNewTab}</span>
          </span>
        </a>
      </figcaption>
    </figure>
  );
};

/** The quote about the MSc thesis, shown inside that project's card. */
export const ThesisEndorsement = () => {
  const { t } = useI18n();

  return (
    <figure className="mt-5 max-w-prose border-l-2 border-sage pl-4">
      <blockquote lang="en" className="font-serif text-lg italic leading-snug text-ink">
        <p>“{QUOTES.thesis}”</p>
      </blockquote>
      <figcaption className="mt-2 text-sm text-ink-muted">
        — {AUTHOR}, {t.endorsement.thesisSupervisor}
      </figcaption>
    </figure>
  );
};
