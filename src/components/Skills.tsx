import React from 'react';
import Section from '@/components/Section';

const Skills = () => {
  const languages = [
    { name: "Catalan", level: "C2 certified" },
    { name: "Spanish", level: "Native" },
    { name: "English", level: "C2 certified" },
    { name: "French", level: "C1 certified" }
  ];

  const technicalSkills = [
    { name: "Microsoft Office", level: "Expert" },
    { name: "Adobe Illustrator", level: "Proficient" },
    { name: "RStudio & Stata", level: "Proficient" },
    { name: "Adobe Photoshop", level: "Proficient" },
    { name: "GIS / QGIS", level: "Intermediate" }
  ];

  const competencies = [
    "Impact Assessment (EIA/SIA)",
    "Policy Evaluation (CBA, MCA, MCCBA)",
    "Stakeholder Engagement",
    "Qualitative Research",
    "ESG Advisory",
    "Social Impact Analysis"
  ];

  const other = [
    "ISEP Membership",
    "Full clean driver's licence"
  ];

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

  return (
    <Section id="skills" eyebrow="Skills" title="Skills & languages">
      <div className="grid gap-6 md:grid-cols-2">
        <LevelTable title="Languages" rows={languages} />
        <LevelTable title="Technical skills" rows={technicalSkills} />
        <ChipList title="Competencies" items={competencies} />
        <ChipList title="Other" items={other} />
      </div>
    </Section>
  );
};

export default Skills;
