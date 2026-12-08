import React from 'react';
import { ArrowDown } from 'lucide-react';
import Section from '@/components/Section';

const UPF_SUBJECTS =
  "https://www.upf.edu/documents/3395976/4210861/Globals+Studies+contents+subjects+ENG.pdf/3e820309-9975-4fe7-a6e5-1968fd3469fb";

// The year-pinned catalogue path keeps working after Ocasys rolls "current" over to a new academic year.
const ocasys = (code: string) => `https://ocasys.rug.nl/2024-2025/catalog/course/${code}`;

type Course = { name: string; url: string; description?: string };

type Degree = {
  degree: string;
  school: string;
  period: string;
  grade?: string;
  focus?: string;
  // projectId matches the id of the dissertation card in Projects.tsx.
  dissertation?: { title: string; supervisor?: string; projectId: string };
  courses: Course[];
};

const education: Degree[] = [
  {
    degree: "MSc Society, Sustainability and Planning",
    school: "University of Groningen",
    period: "2024–2025",
    grade: "Final grade: 7.6",
    focus: "Coursework spanning impact assessment, policy evaluation, neighbourhood revitalisation, and living lab approaches.",
    dissertation: {
      title: "Commerce and community: Understanding municipal markets as key infrastructures for neighbourhood social capital in Barcelona",
      supervisor: "Gwenda van der Vaart",
      projectId: "project-msc-dissertation"
    },
    courses: [
      {
        name: "Impact Assessment & Policy Evaluation",
        url: ocasys("GEMIAPE"),
        description: "How planners use impact and evaluation studies to deal with complexity and uncertainty. Covers social and environmental impact assessment, societal cost-benefit analysis (CBA), multi-criteria analysis (MCA) and the mixed MCCBA method, applied to infrastructure, housing, energy and climate adaptation policy, and ex-post evaluation of realised plans."
      },
      {
        name: "Living Lab Sustainable Places",
        url: ocasys("GEMLLSP"),
        description: "Team project for a real municipal client. Socio-spatial data, policy documents, client and stakeholder meetings, and site exploration feed into a policy advice with a vision for a more sustainable place. Assessed on the team advice, a presentation and an individual reflective essay."
      },
      {
        name: "Revitalising Neighbourhoods",
        url: ocasys("GEMRN"),
        description: "Urban renewal policy and its effect on residents. Covers which interventions help revitalise neighbourhoods, how public, private and civic actors work together, and how liveability, well-being and gentrification are used to analyse neighbourhood change, comparing Dutch practice with other countries."
      }
    ]
  },
  {
    degree: "Pre-MSc Society, Sustainability and Planning",
    school: "University of Groningen",
    period: "2023–2024",
    grade: "Average grade: 8.16",
    dissertation: {
      title: "Addressing soundscape deterioration: Strategies for mitigating noise pollution in areas affected by overtourism",
      supervisor: "Özlem Altinkaya-Genel, PhD",
      projectId: "project-pre-msc-dissertation"
    },
    courses: [
      {
        name: "Statistics",
        url: ocasys("GESTAT1"),
        description: "Selecting, applying and interpreting descriptive and inferential statistics: levels of measurement, spatial sampling, measures of centrality and dispersion, z-tests, t-tests and their non-parametric alternatives, and research data management. Carried out in R."
      },
      {
        name: "Methods for Academic Research",
        url: ocasys("GEASRM"),
        description: "The full quantitative research cycle: designing a study, collecting, managing and analysing data, and reporting and discussing results in an academic way, through individual and group assignments."
      },
      {
        name: "Urbanism & Planning",
        url: ocasys("GESP1"),
        description: "The history and evolution of cities from the first settlements to the contemporary urban world, and the origins of spatial planning as a discipline."
      },
      {
        name: "People, Place and Culture",
        url: ocasys("GEPPLCUL"),
        description: "Cultural geography: glocalisation, community development in a globalising world, and everyday geographies of exclusion. Includes a group research project on a contested geographical case."
      }
    ]
  },
  {
    degree: "Erasmus exchange semester",
    school: "University of Geneva",
    period: "Feb 2023 – Jun 2023",
    focus: "Exchange semester during the BSc Global Studies at Pompeu Fabra University.",
    courses: []
  },
  {
    degree: "BSc Global Studies",
    school: "Pompeu Fabra University",
    period: "2020–2023",
    grade: "Average grade: 8.4",
    dissertation: {
      title: "The UN’s Sustainable Development Target 6.5 in Geneva: Transboundary water management in Greater Geneva, a modern case study of hydro diplomacy",
      projectId: "project-bsc-dissertation"
    },
    courses: [
      { name: "International Environmental Law", url: UPF_SUBJECTS },
      { name: "International Relations", url: UPF_SUBJECTS },
      { name: "Data Analysis", url: UPF_SUBJECTS },
      { name: "Economics and International Finance", url: UPF_SUBJECTS }
    ]
  }
];

const SubHeading = ({ children }: { children: React.ReactNode }) => (
  <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-muted">{children}</h4>
);

const Education = () => {
  return (
    <Section id="education" eyebrow="Education" title="Academic background" tone="paper">
      <ol className="space-y-6">
        {education.map((edu) => (
          <li
            key={edu.degree}
            className="grid gap-4 rounded-xl border border-line bg-white p-6 md:grid-cols-[180px_1fr] md:gap-8 md:p-8"
          >
            <div>
              <p className="font-semibold text-forest">{edu.period}</p>
              {edu.grade && <p className="mt-1 text-sm font-medium text-ink">{edu.grade}</p>}
            </div>

            <div className="min-w-0">
              <h3 className="font-serif text-xl font-semibold text-ink md:text-2xl">{edu.degree}</h3>
              <p className="mt-1 text-ink-muted">{edu.school}</p>
              {edu.focus && <p className="mt-3 max-w-prose text-ink-muted">{edu.focus}</p>}

              {edu.dissertation && (
                <div className="mt-5 border-l-4 border-forest pl-4">
                  <p className="text-sm text-ink-muted">
                    <span className="font-semibold text-ink">Dissertation:</span> {edu.dissertation.title}
                  </p>
                  {edu.dissertation.supervisor && (
                    <p className="mt-1 text-sm text-ink-muted">Supervisor: {edu.dissertation.supervisor}</p>
                  )}
                  <a
                    href={`#${edu.dissertation.projectId}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-forest underline-offset-4 hover:underline"
                  >
                    <ArrowDown size={14} aria-hidden="true" />
                    See the project
                  </a>
                </div>
              )}

              {edu.courses.length > 0 && (
                <div className="mt-6">
                  <SubHeading>Selected courses</SubHeading>
                  <ul
                    className={`mt-3 grid gap-x-8 gap-y-5 ${
                      edu.courses.some((c) => c.description) ? 'lg:grid-cols-2' : 'sm:grid-cols-2'
                    }`}
                  >
                    {edu.courses.map((course) => (
                      <li key={course.name}>
                        <a
                          href={course.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-forest hover:decoration-forest"
                        >
                          {course.name}
                        </a>
                        {course.description && (
                          <p className="mt-1 text-sm leading-relaxed text-ink-muted">{course.description}</p>
                        )}
                      </li>
                    ))}
                  </ul>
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
