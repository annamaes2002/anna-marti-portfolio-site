import React from 'react';
import Section from '@/components/Section';

const Experience = () => {
  const experiences = [
    {
      title: "Secretary",
      company: "Master Network Committee FSS",
      type: "Executive Committee member",
      location: "University of Groningen",
      period: "Oct 2024 – Jul 2025",
      points: [
        "Project management and coordination across a multi-programme student network.",
        "Communication, agenda-setting, and inter-programme stakeholder engagement."
      ]
    },
    {
      title: "Waitress",
      company: "Cato Catering",
      type: "Part-time job",
      location: "Groningen, Netherlands",
      period: "Sep 2024 – Jul 2025",
      points: ["Customer service, teamwork, and multitasking in a fast-paced environment."]
    },
    {
      title: "English Translator",
      company: "UN Volunteers",
      type: "Volunteering",
      location: "Europe and Central Asia Regional Office",
      period: "Jul 2023 – Aug 2023",
      points: [
        "Provided English translation for the UN Volunteers regional office, supporting intercultural communication and document preparation in a multilateral international context.",
        "Applied advanced language proficiency and attention to detail across cross-cultural material."
      ]
    }
  ];

  return (
    <Section id="experience" eyebrow="Experience" title="Professional & voluntary experience">
      <ol className="divide-y divide-line border-y border-line">
        {experiences.map((exp) => (
          <li
            key={`${exp.company}-${exp.title}`}
            className="grid gap-2 py-6 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <p className="font-semibold text-forest">{exp.period}</p>
            <div>
              <h3 className="font-serif text-xl font-semibold text-ink md:text-2xl">
                {exp.title}, {exp.company}
              </h3>
              <p className="mt-1 text-ink-muted">
                {exp.type} · {exp.location}
              </p>
              <ul className="mt-3 max-w-prose list-disc space-y-1.5 pl-5 text-ink-muted marker:text-sage">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
