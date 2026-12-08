import Section from '@/components/Section';
import { useI18n } from '@/i18n/context';
import type { ExperienceId } from '@/i18n/types';

// Dates are "year-month" so each language can write the months its own way.
const experiences: { id: ExperienceId; start: string; end: string }[] = [
  { id: "secretary", start: "2024-10", end: "2025-07" },
  { id: "hospitality", start: "2023-09", end: "2026-11" },
  { id: "translator", start: "2023-07", end: "2023-08" }
];

const Experience = () => {
  const { t, formatMonth } = useI18n();

  return (
    <Section id="experience" eyebrow={t.nav.sections.experience} title={t.experience.title} tone="paper">
      <ol className="divide-y divide-line border-y border-line">
        {experiences.map(({ id, start, end }) => {
          const exp = t.experience.items[id];
          return (
            <li key={id} className="grid gap-2 py-6 md:grid-cols-[180px_1fr] md:gap-8">
              <p className="font-semibold text-forest">
                {formatMonth(start)} – {formatMonth(end)}
              </p>
              <div>
                <h3 className="font-serif text-xl font-semibold text-ink md:text-2xl">
                  {exp.company ? `${exp.title}, ${exp.company}` : exp.title}
                </h3>
                <p className="mt-1 text-ink-muted">
                  {exp.type} · {exp.location}
                </p>
                <ul className="mt-3 max-w-prose text-justify hyphens-auto list-disc space-y-1.5 pl-5 text-ink-muted marker:text-sage">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
};

export default Experience;
