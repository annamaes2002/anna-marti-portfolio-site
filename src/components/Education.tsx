import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import Section from '@/components/Section';

const UPF_SUBJECTS =
  "https://www.upf.edu/documents/3395976/4210861/Globals+Studies+contents+subjects+ENG.pdf/3e820309-9975-4fe7-a6e5-1968fd3469fb";

// The year-pinned catalogue path keeps working after Ocasys rolls "current" over to a new academic year.
const ocasys = (code: string) => `https://ocasys.rug.nl/2024-2025/catalog/course/${code}`;

type Course = { name: string; url: string; description?: string };
type Figure = { src: string; alt: string; caption: string };

type Degree = {
  degree: string;
  school: string;
  period: string;
  grade?: string;
  focus?: string;
  dissertation?: { title: string; supervisor?: string; url: string; external?: boolean };
  methods?: string[];
  courses: Course[];
  figures?: Figure[];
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
      url: "/pdfs/msc_thesis.pdf"
    },
    methods: [
      "Cost-Benefit Analysis (CBA)",
      "Multi-Criteria Analysis (MCA)",
      "MCCBA",
      "Environmental Impact Assessment",
      "Semi-structured interviews",
      "Non-participant observation",
      "Participatory focus groups",
      "Stakeholder engagement"
    ],
    courses: [
      {
        name: "Impact Assessment & Policy Evaluation",
        url: ocasys("GEMIAPE"),
        description: "Social and environmental impact assessment, societal cost-benefit analysis, multi-criteria analysis and the mixed MCCBA method, applied to infrastructure, housing, energy and climate policy."
      },
      {
        name: "Living Lab Sustainable Places",
        url: ocasys("GEMLLSP"),
        description: "Team project for a real municipal client: socio-spatial data, policy documents, stakeholder meetings and site visits combined into a policy advice."
      },
      {
        name: "Revitalising Neighbourhoods",
        url: ocasys("GEMRN"),
        description: "Urban renewal policy, the roles of public, private and civic actors, and the concepts of liveability, well-being and gentrification."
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
      url: "https://frw.studenttheses.ub.rug.nl/4664/",
      external: true
    },
    methods: ["Research by design", "ArcGIS mapping", "Soundmapping", "Statistics in R", "Case study analysis"],
    courses: [
      {
        name: "Statistics",
        url: ocasys("GESTAT1"),
        description: "Descriptive and inferential statistics, including spatial sampling, t-tests and non-parametric tests, carried out in R."
      },
      {
        name: "Methods for Academic Research",
        url: ocasys("GEASRM"),
        description: "The full quantitative research cycle: designing, collecting, managing and analysing data, and reporting the results."
      },
      {
        name: "Urbanism & Planning",
        url: ocasys("GESP1"),
        description: "The history and evolution of cities, and the origins of spatial planning as a discipline."
      },
      {
        name: "People, Place and Culture",
        url: ocasys("GEPPLCUL"),
        description: "Cultural geography: glocalisation, community development and everyday geographies of exclusion, with a group study of a contested case."
      }
    ],
    figures: [
      {
        src: "/images/pre-msc/final-design-map.webp",
        alt: "ArcGIS map of Turó de la Rovira showing proposed sound barriers and vegetation between the tourist attraction area and the residential area",
        caption: "Final design map: sound barriers and vegetation between the tourist site and the residential area. ArcGIS, scale 1:1,170."
      },
      {
        src: "/images/pre-msc/access-points-map.webp",
        alt: "ArcGIS map of open and closed access routes, access points and bus stops around Turó de la Rovira",
        caption: "Access point design map: open and closed routes to the tourist site. ArcGIS, scale 1:4,679."
      },
      {
        src: "/images/pre-msc/soundmaps.webp",
        alt: "Two satellite-based soundmaps of the site recorded on 11 and 16 April 2024, coloured by noise level in decibels",
        caption: "Soundmaps from field recordings on 11 and 16 April 2024, noise level in dB. Noise Capture app."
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
      url: "/pdfs/bsc_disseration.pdf"
    },
    methods: ["Multi-level governance analysis", "Stakeholder analysis", "Data analysis"],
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
                <div className="mt-6 rounded-lg border-l-4 border-forest bg-paper px-5 py-4">
                  <SubHeading>Dissertation</SubHeading>
                  <p className="mt-2 font-serif text-lg font-semibold leading-snug text-ink">
                    {edu.dissertation.title}
                  </p>
                  {edu.dissertation.supervisor && (
                    <p className="mt-1 text-sm text-ink-muted">Supervisor: {edu.dissertation.supervisor}</p>
                  )}
                  <a
                    href={edu.dissertation.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-forest underline-offset-4 hover:underline"
                  >
                    {edu.dissertation.external ? (
                      <ExternalLink size={16} aria-hidden="true" />
                    ) : (
                      <FileText size={16} aria-hidden="true" />
                    )}
                    Read the dissertation
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              )}

              {edu.figures && (
                <div className="mt-6">
                  <SubHeading>Map work</SubHeading>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {edu.figures.map((fig) => (
                      <figure key={fig.src} className="overflow-hidden rounded-lg border border-line bg-white">
                        <a href={fig.src} target="_blank" rel="noopener noreferrer" className="block">
                          <img
                            src={fig.src}
                            alt={fig.alt}
                            loading="lazy"
                            className="aspect-[4/3] w-full bg-white object-contain transition-opacity hover:opacity-90"
                          />
                        </a>
                        <figcaption className="border-t border-line px-3 py-2 text-xs leading-relaxed text-ink-muted">
                          {fig.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {edu.methods && (
                <div className="mt-6">
                  <SubHeading>Methods & tools</SubHeading>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {edu.methods.map((method) => (
                      <li key={method} className="rounded-full bg-sage-light px-3 py-1.5 text-sm text-forest">
                        {method}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {edu.courses.length > 0 && (
                <div className="mt-6">
                  <SubHeading>Selected courses</SubHeading>
                  <ul
                    className={`mt-3 grid gap-x-8 gap-y-4 ${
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
