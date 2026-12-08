import Section from '@/components/Section';
import { useI18n } from '@/i18n/context';

const LevelTable = ({ title, rows }: { title: string; rows: { name: string; level: string }[] }) => (
  <div className="rounded-xl border border-line bg-white p-6">
    <h3 className="font-serif text-xl font-semibold text-ink">{title}</h3>
    <dl className="mt-4 divide-y divide-line">
      {rows.map((row) => (
        <div key={row.name} className="flex items-baseline justify-between gap-4 py-3">
          <dt className="font-medium text-ink">{row.name}</dt>
          <dd className="text-sm text-ink-muted">{row.level}</dd>
        </div>
      ))}
    </dl>
  </div>
);

const ChipList = ({ title, items }: { title: string; items: string[] }) => (
  <div className="rounded-xl border border-line bg-white p-6">
    <h3 className="font-serif text-xl font-semibold text-ink">{title}</h3>
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-sage-light px-3 py-1.5 text-sm text-forest">
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Skills = () => {
  const { t } = useI18n();
  const s = t.skills;

  return (
    <Section id="skills" eyebrow={t.nav.sections.skills} title={s.title} tone="paper">
      <div className="grid gap-6 md:grid-cols-2">
        <LevelTable title={s.languagesTitle} rows={s.languages} />
        <LevelTable title={s.technicalTitle} rows={s.technical} />
        <ChipList title={s.competenciesTitle} items={s.competencies} />
        <ChipList title={s.otherTitle} items={s.other} />
      </div>
    </Section>
  );
};

export default Skills;
