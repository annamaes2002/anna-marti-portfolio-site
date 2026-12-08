import React, { useId, useState } from 'react';
import { ArrowDown, ChevronDown } from 'lucide-react';
import Section from '@/components/Section';
import { asset } from '@/lib/site';
import { useI18n } from '@/i18n/context';
import type { CourseId, PlaceId } from '@/i18n/types';

// The year-pinned catalogue path keeps working after Ocasys rolls "current" over to a new academic year.
const ocasys = (code: string) => `https://ocasys.rug.nl/2024-2025/catalog/course/${code}`;
const upfGuide = (code: number) =>
  `https://gestioacademica.upf.edu/doa/consultaPublica/look%5Bconpub%5DMostrarPubGuiaDocAs?entradaPublica=true&idiomaPais=ca.ES&_anoAcademico=2023&_codAsignatura=${code}`;

// Course, degree and thesis names are official titles, so they stay the same in every language.
// `lang` marks the language they are written in, so screen readers pronounce them correctly.
type Course = { id: CourseId; name: string; url: string; lang?: string };

type Degree = {
  name: string;
  place: PlaceId;
  period: string;
  grade: { kind: 'final' | 'average'; value: number };
  showFocus?: boolean;
  // projectId matches the id of the dissertation card in Projects.tsx.
  dissertation: { title: string; supervisor?: string; supervisorUrl?: string; projectId: string };
  exchange?: { place: PlaceId; start: string; end: string; courses: Course[] };
  courses: Course[];
};

const education: Degree[] = [
  {
    name: "MSc Society, Sustainability and Planning",
    place: "groningen",
    period: "2024–2025",
    grade: { kind: "final", value: 7.6 },
    showFocus: true,
    dissertation: {
      title: "Commerce and community: Understanding municipal markets as key infrastructures for neighbourhood social capital in Barcelona",
      supervisor: "Gwenda van der Vaart, PhD",
      supervisorUrl: "https://www.rug.nl/staff/g.van.der.vaart/",
      projectId: "project-msc-dissertation"
    },
    courses: [
      { id: "impactAssessment", name: "Impact Assessment & Policy Evaluation", url: ocasys("GEMIAPE") },
      { id: "livingLabCourse", name: "Living Lab Sustainable Places", url: ocasys("GEMLLSP") },
      { id: "revitalisingNeighbourhoods", name: "Revitalising Neighbourhoods", url: ocasys("GEMRN") },
      { id: "reinventingPlanning", name: "Reinventing Environmental Planning", url: ocasys("GEMREENVPL") }
    ]
  },
  {
    name: "Pre-MSc Society, Sustainability and Planning",
    place: "groningen",
    period: "2023–2024",
    grade: { kind: "average", value: 8.16 },
    dissertation: {
      title: "Addressing soundscape deterioration: Strategies for mitigating noise pollution in areas affected by overtourism",
      supervisor: "Özlem Altinkaya-Genel, PhD",
      supervisorUrl: "https://www.rug.nl/staff/o.altinkaya/?lang=en",
      projectId: "project-pre-msc-dissertation"
    },
    courses: [
      { id: "statistics", name: "Statistics", url: ocasys("GESTAT1") },
      { id: "researchMethods", name: "Methods for Academic Research", url: ocasys("GEASRM") },
      { id: "urbanismPlanning", name: "Urbanism & Planning", url: ocasys("GESP1") },
      { id: "peoplePlaceCulture", name: "People, Place and Culture", url: ocasys("GEPPLCUL") }
    ]
  },
  {
    name: "BSc Global Studies",
    place: "upf",
    period: "2020–2023",
    grade: { kind: "average", value: 8.4 },
    dissertation: {
      title: "The UN’s Sustainable Development Target 6.5 in Geneva: Transboundary water management in Greater Geneva, a modern case study of hydro diplomacy",
      projectId: "project-bsc-dissertation"
    },
    exchange: {
      place: "geneva",
      start: "2023-02",
      end: "2023-06",
      courses: [
        { id: "environmentalLaw", name: "International Environmental Law", url: "https://pgc.unige.ch/main/teachings/details/2026-J2D231" },
        { id: "metropole", name: "Géographies de la métropole", lang: "fr", url: "https://pgc.unige.ch/main/teachings/details/T206006?year=2026&fac=default-value" }
      ]
    },
    courses: [
      { id: "legalFoundations", name: "Legal Foundations of Global Society", url: upfGuide(23239) },
      { id: "geography", name: "Geography, Environment and Sustainability", url: upfGuide(23254) },
      { id: "dataAnalysis", name: "Data Analysis", url: asset("pdfs/data_analysis_course.pdf") },
      { id: "economics", name: "Economics and International Finance", url: upfGuide(23242) }
    ]
  }
];

const SubHeading = ({ children }: { children: React.ReactNode }) => (
  <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-muted">{children}</h4>
);

const CourseItem = ({ course }: { course: Course }) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const descriptionId = useId();
  const description = t.education.courses[course.id];
  const lang = course.lang ?? 'en';

  return (
    <li>
      <div className="flex items-start justify-between gap-3">
        <a
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          lang={lang}
          className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-forest hover:decoration-forest"
        >
          {course.name}
        </a>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={descriptionId}
          className="inline-flex shrink-0 items-center gap-1 rounded text-sm text-forest hover:underline underline-offset-4"
        >
          {open ? t.education.showLess : t.education.showMore}
          <span className="sr-only" lang={lang}> {course.name}</span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
      {open && (
        <p id={descriptionId} className="mt-2 text-justify hyphens-auto text-sm leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
    </li>
  );
};

const CourseList = ({ courses }: { courses: Course[] }) => (
  <ul className="mt-3 grid items-start gap-x-10 gap-y-4 sm:grid-cols-2">
    {courses.map((course) => (
      <CourseItem key={course.id} course={course} />
    ))}
  </ul>
);

const Education = () => {
  const { t, formatMonth, formatNumber } = useI18n();
  const e = t.education;
  const placeWithCountry = (id: PlaceId) => `${t.places[id].name}, ${t.places[id].country}`;

  return (
    <Section id="education" eyebrow={t.nav.sections.education} title={e.title}>
      <ol className="space-y-6">
        {education.map((edu) => (
          <li
            key={edu.name}
            className="grid gap-4 rounded-xl border border-line bg-white p-6 md:grid-cols-[180px_1fr] md:gap-8 md:p-8"
          >
            <div>
              <p className="font-semibold text-forest">{edu.period}</p>
              <p className="mt-1 text-sm font-medium text-ink">
                {(edu.grade.kind === 'final' ? e.finalGrade : e.averageGrade)(formatNumber(edu.grade.value))}
              </p>
            </div>

            <div className="min-w-0">
              <h3 lang="en" className="font-serif text-xl font-semibold text-ink md:text-2xl">{edu.name}</h3>
              <p className="mt-1 text-ink-muted">{placeWithCountry(edu.place)}</p>
              {edu.showFocus && <p className="mt-3 max-w-prose text-justify hyphens-auto text-ink-muted">{e.mscFocus}</p>}

              <div className="mt-5 border-l-4 border-forest pl-4">
                <p className="text-sm text-ink-muted">
                  <span className="font-semibold text-ink">{e.dissertation}</span>{' '}
                  <span lang="en">{edu.dissertation.title}</span>
                </p>
                {edu.dissertation.supervisor && (
                  <p className="mt-1 text-sm text-ink-muted">
                    {e.supervisor}{' '}
                    {edu.dissertation.supervisorUrl ? (
                      <a
                        href={edu.dissertation.supervisorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline decoration-line underline-offset-4 transition-colors hover:text-forest hover:decoration-forest"
                      >
                        {edu.dissertation.supervisor}
                      </a>
                    ) : (
                      edu.dissertation.supervisor
                    )}
                  </p>
                )}
                <a
                  href={`#${edu.dissertation.projectId}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-forest underline-offset-4 hover:underline"
                >
                  <ArrowDown size={14} aria-hidden="true" />
                  {e.seeProject}
                </a>
              </div>

              <div className="mt-6">
                <SubHeading>{e.selectedCourses}</SubHeading>
                <CourseList courses={edu.courses} />
              </div>

              {edu.exchange && (
                <div className="mt-6 border-t border-line pt-6">
                  <SubHeading>{e.exchange}</SubHeading>
                  <p className="mt-3 font-medium text-ink">{e.exchangeName}</p>
                  <p className="mt-1 text-sm text-ink-muted">
                    {placeWithCountry(edu.exchange.place)} · {formatMonth(edu.exchange.start)} – {formatMonth(edu.exchange.end)}
                  </p>
                  <div className="mt-5">
                    <SubHeading>{e.selectedCourses}</SubHeading>
                    <CourseList courses={edu.exchange.courses} />
                  </div>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default Education;
