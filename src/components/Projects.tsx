import React, { useEffect, useState } from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import Section from '@/components/Section';
import { asset } from '@/lib/site';

type Figure = { src: string; alt: string; caption: string };

type Project = {
  id?: string;
  label: string;
  context?: string;
  title: string;
  institution: string;
  year: string;
  summary: string;
  methods: string[];
  figures?: Figure[];
  pdf?: string;
  url?: string;
};

type OpenPdf = { src: string; title: string };

// The ids are link targets for the "See the project" links in Education.tsx.
const dissertations: Project[] = [
  {
    id: "project-msc-dissertation",
    label: "MSc Dissertation",
    context: "Individual research",
    title: "Commerce and community: Understanding municipal markets as key infrastructures for neighbourhood social capital in Barcelona",
    institution: "University of Groningen",
    year: "2025",
    pdf: asset("pdfs/msc_thesis.pdf"),
    summary: "Investigated Barcelona's municipal market network as a social infrastructure for neighbourhood social capital, combining non-participant observations, semi-structured interviews, and a participatory focus group with local residents and market professionals. Findings examined how familiarity, routine interaction, and local embeddedness contribute to community cohesion, and produced revitalisation strategies grounded in placemaking and community development approaches.",
    methods: ["Semi-structured interviews", "Non-participant observation", "Participatory focus group", "Placemaking"]
  },
  {
    id: "project-pre-msc-dissertation",
    label: "Pre-MSc Dissertation",
    context: "Individual research",
    title: "Addressing soundscape deterioration: Strategies for mitigating noise pollution in areas affected by overtourism",
    institution: "University of Groningen",
    year: "2024",
    url: "https://frw.studenttheses.ub.rug.nl/4664/",
    summary: "Developed a research-by-design spatial plan to mitigate noise pollution caused by overtourism at the Turó de la Rovira in Barcelona, balancing the well-being needs of residents with the preservation of the site's tourist appeal. Drawing on soundscape frameworks and international case studies, the design combined sound barriers, strategic landscape, and access point modifications as complementary spatial strategies.",
    methods: ["Research by design", "ArcGIS mapping", "Soundmapping", "Case study analysis"],
    figures: [
      {
        src: asset("images/pre-msc/final-design-map.webp"),
        alt: "ArcGIS map of Turó de la Rovira showing proposed sound barriers and vegetation between the tourist attraction area and the residential area",
        caption: "Final design map: sound barriers and vegetation between the tourist site and the residential area. ArcGIS, scale 1:1,170."
      },
      {
        src: asset("images/pre-msc/access-points-map.webp"),
        alt: "ArcGIS map of open and closed access routes, access points and bus stops around Turó de la Rovira",
        caption: "Access point design map: open and closed routes to the tourist site. ArcGIS, scale 1:4,679."
      },
      {
        src: asset("images/pre-msc/soundmaps.webp"),
        alt: "Two satellite-based soundmaps of the site recorded on 11 and 16 April 2024, coloured by noise level in decibels",
        caption: "Soundmaps from field recordings on 11 and 16 April 2024, noise level in dB. Noise Capture app."
      }
    ]
  },
  {
    id: "project-bsc-dissertation",
    label: "BSc Dissertation",
    context: "Individual research",
    title: "The UN’s Sustainable Development Target 6.5 in Geneva: Transboundary water management in Greater Geneva, a modern case study of hydro diplomacy",
    institution: "Pompeu Fabra University",
    year: "2023",
    pdf: asset("pdfs/bsc_disseration.pdf"),
    summary: "Analysed multi-level water governance frameworks across Switzerland and France, evaluating how institutional structures and stakeholder dynamics shape transboundary cooperation in line with SDG 6.5. Developed practical recommendations for sustainable, cross-border resource management.",
    methods: ["Multi-level governance analysis", "Stakeholder analysis", "Policy recommendations"]
  }
];

const academicProjects: Project[] = [
  {
    label: "Policy advice",
    context: "Group project, 4 students",
    title: "Policy Advice: Sneek’s car-free policy",
    institution: "University of Groningen",
    year: "2025",
    pdf: asset("pdfs/car_free_policy.pdf"),
    summary: "Policy advice on reducing car traffic in the city centre of Sneek to improve liveability. The group compared three alternatives (zone and time-slot regulation, traffic redirection, and park and ride) in a multi-criteria analysis with a sensitivity analysis, and tested public opinion with a Maptionnaire survey. The advice also includes a stakeholder engagement plan, an impact rating matrix and a management plan. Traffic redirection came out as the most favourable option.",
    methods: ["Multi-Criteria Analysis (MCA)", "Sensitivity analysis", "Maptionnaire survey", "Stakeholder engagement plan", "Impact rating matrix"]
  },
  {
    label: "Placemaking proposal",
    context: "Individual project",
    title: "New life to vacant spaces through community-centred placemaking: The case of the Hostafrancs market",
    institution: "University of Groningen",
    year: "2025",
    pdf: asset("pdfs/placemaking.pdf"),
    summary: "Proposal to turn the vacant basement of the Hostafrancs market in Barcelona into a multifunctional community space. Built on placemaking, place attachment and participatory art theory, it sets out a citizen-led process with municipal authorities, market workers, residents and vulnerable groups, using participatory art and co-creation workshops. Includes case studies of redeveloped communal spaces, a stakeholder engagement plan and a scaling-up strategy for other markets.",
    methods: ["Placemaking", "Participatory art", "Co-creation workshops", "Stakeholder engagement plan", "Case study analysis"]
  },
  {
    label: "Strategic policy plan",
    context: "Group project, 5 students",
    title: "Loss of biodiversity in the Alpine region",
    institution: "University of Groningen",
    year: "2025",
    pdf: asset("pdfs/biodiversity_loss.pdf"),
    summary: "Strategic policy plan to address biodiversity loss in the Alps by giving the Alpine Convention more executive power through collaboration with the European Union, aiming at a binding environmental treaty for all Alpine countries. The five-step multi-level governance strategy covers problem identification, responsibilities, mandatory tools and incentives, implementation, and evaluation.",
    methods: ["Multi-level governance", "Stakeholder analysis", "Policy design", "Policy evaluation"]
  }
];

const conferences = [
  { title: "GeoPromotion", institution: "University of Groningen", year: "2024/2025" },
  { title: "Youth Forum on Climate in the Mediterranean +25", institution: "Pompeu Fabra University", year: "2020" }
];

const GroupHeading = ({ children, first }: { children: React.ReactNode; first?: boolean }) => (
  <h3 className={`mb-6 text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted ${first ? '' : 'mt-12'}`}>
    {children}
  </h3>
);

const Projects = () => {
  const [openPdf, setOpenPdf] = useState<OpenPdf | null>(null);

  // A history entry per open viewer lets the browser back button close it on mobile.
  useEffect(() => {
    if (!openPdf) return;
    window.history.pushState({ pdfOpen: true }, '');
    const handlePopState = () => setOpenPdf(null);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [openPdf]);

  const closeViewer = () => {
    setOpenPdf(null);
    if (window.history.state?.pdfOpen) window.history.back();
  };

  const DocumentAction = ({ project }: { project: Project }) => {
    const className =
      "inline-flex items-center gap-2 font-medium text-forest underline-offset-4 hover:underline";
    if (project.pdf) {
      return (
        <button
          type="button"
          className={className}
          onClick={() => setOpenPdf({ src: project.pdf!, title: project.title })}
        >
          <FileText size={18} aria-hidden="true" />
          Read document
        </button>
      );
    }
    if (project.url) {
      return (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className={className}>
          <ExternalLink size={18} aria-hidden="true" />
          Read document
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      );
    }
    return null;
  };

  const ProjectCard = ({ project }: { project: Project }) => (
    <article
      id={project.id}
      className="grid gap-4 rounded-xl border border-line bg-white p-6 md:grid-cols-[180px_1fr] md:gap-8 md:p-8"
    >
      <div>
        <p className="font-semibold text-forest">{project.label}</p>
        <p className="mt-1 text-sm text-ink-muted">
          {project.year} · {project.institution}
        </p>
        {project.context && <p className="mt-1 text-sm text-ink-muted">{project.context}</p>}
      </div>
      <div className="min-w-0">
        <h4 className="font-serif text-xl font-semibold leading-snug text-ink">{project.title}</h4>
        <p className="mt-3 max-w-prose leading-relaxed text-ink-muted">{project.summary}</p>

        {project.figures && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.figures.map((fig) => (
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
        )}

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Methods and tools">
          {project.methods.map((method) => (
            <li key={method} className="rounded-full bg-sage-light px-3 py-1.5 text-sm text-forest">
              {method}
            </li>
          ))}
        </ul>

        <div className="mt-5">
          <DocumentAction project={project} />
        </div>
      </div>
    </article>
  );

  return (
    <Section id="projects" eyebrow="Projects" title="Research & academic work" tone="paper">
      <GroupHeading first>Dissertations</GroupHeading>
      <div className="space-y-6">
        {dissertations.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <GroupHeading>Academic projects</GroupHeading>
      <div className="space-y-6">
        {academicProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <GroupHeading>Conferences</GroupHeading>
      <ul className="divide-y divide-line rounded-xl border border-line bg-white">
        {conferences.map((conf) => (
          <li key={conf.title} className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-ink">{conf.title}</p>
              <p className="text-sm text-ink-muted">{conf.institution}</p>
            </div>
            <p className="text-sm font-medium text-forest">{conf.year}</p>
          </li>
        ))}
      </ul>

      <Dialog open={!!openPdf} onOpenChange={(open) => !open && closeViewer()}>
        <DialogContent className="flex h-[90vh] w-[95vw] max-w-5xl flex-col gap-3 p-4 sm:p-6">
          <DialogTitle className="pr-8 font-serif text-lg leading-snug text-ink">{openPdf?.title}</DialogTitle>
          {openPdf && (
            <>
              <iframe
                src={encodeURI(openPdf.src)}
                className="w-full flex-1 rounded border border-line"
                title={openPdf.title}
              />
              <a
                href={encodeURI(openPdf.src)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start text-sm font-medium text-forest underline-offset-4 hover:underline"
              >
                <ExternalLink size={16} aria-hidden="true" />
                Open in a new tab
              </a>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
};

export default Projects;
