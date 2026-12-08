import React, { useEffect, useState } from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import Section from '@/components/Section';

type Project = {
  label?: string;
  title: string;
  institution: string;
  year: string;
  summary?: string;
  pdf?: string;
  url?: string;
};

type OpenPdf = { src: string; title: string };

const dissertations: Project[] = [
  {
    label: "MSc Dissertation",
    title: "Commerce and community: Understanding municipal markets as key infrastructures for neighbourhood social capital in Barcelona",
    institution: "University of Groningen",
    pdf: "/pdfs/msc_thesis.pdf",
    summary: "Investigated Barcelona's municipal market network as a social infrastructure for neighbourhood social capital, combining non-participant observations, semi-structured interviews, and a participatory focus group with local residents and market professionals. Findings examined how familiarity, routine interaction, and local embeddedness contribute to community cohesion, and produced revitalisation strategies grounded in placemaking and community development approaches.",
    year: "2025"
  },
  {
    label: "Pre-MSc Dissertation",
    title: "Addressing soundscape deterioration: Strategies for mitigating noise pollution in areas affected by overtourism",
    institution: "University of Groningen",
    url: "https://frw.studenttheses.ub.rug.nl/4664/",
    summary: "Developed a research-by-design spatial plan to mitigate noise pollution caused by overtourism at the Turó de la Rovira in Barcelona, balancing the well-being needs of residents with the preservation of the site's tourist appeal. Drawing on soundscape frameworks and international case studies, the design combined sound barriers, strategic landscape, and access point modifications as complementary spatial strategies.",
    year: "2024"
  },
  {
    label: "BSc Dissertation",
    title: "The UN’s Sustainable Development Target 6.5 in Geneva: Transboundary water management in Greater Geneva, a modern case study of hydro diplomacy",
    institution: "Pompeu Fabra University",
    pdf: "/pdfs/bsc_disseration.pdf",
    summary: "Analysed multi-level water governance frameworks across Switzerland and France, evaluating how institutional structures and stakeholder dynamics shape transboundary cooperation in line with SDG 6.5. Developed practical recommendations for sustainable, cross-border resource management.",
    year: "2023"
  }
];

const academicProjects: Project[] = [
  {
    title: "Policy Advice: Sneek’s car-free policy",
    institution: "University of Groningen",
    pdf: "/pdfs/car_free_policy.pdf",
    summary: "CBA/MCA evaluation of mobility, environment, and social equity trade-offs.",
    year: "2025"
  },
  {
    title: "New life to vacant spaces through community-centred placemaking: The case of the Hostafrancs market",
    institution: "University of Groningen",
    pdf: "/pdfs/placemaking.pdf",
    summary: "Participatory planning and stakeholder engagement analysis.",
    year: "2025"
  },
  {
    title: "Loss of biodiversity in the Alpine region",
    institution: "University of Groningen",
    pdf: "/pdfs/biodiversity_loss.pdf",
    summary: "EIA frameworks applied to conservation policy assessment.",
    year: "2025"
  }
];

const conferences = [
  { title: "GeoPromotion", institution: "University of Groningen", year: "2024/2025" },
  { title: "Youth Forum on Climate in the Mediterranean +25", institution: "Pompeu Fabra University", year: "2020" }
];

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

  return (
    <Section id="projects" eyebrow="Projects" title="Research & academic work" tone="paper">
      <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">Dissertations</h3>
      <div className="space-y-6">
        {dissertations.map((project) => (
          <article
            key={project.title}
            className="grid gap-4 rounded-xl border border-line bg-white p-6 md:grid-cols-[180px_1fr] md:gap-8 md:p-8"
          >
            <div>
              <p className="font-semibold text-forest">{project.label}</p>
              <p className="mt-1 text-sm text-ink-muted">
                {project.year} · {project.institution}
              </p>
            </div>
            <div>
              <h4 className="font-serif text-xl font-semibold leading-snug text-ink">{project.title}</h4>
              <p className="mt-3 max-w-prose leading-relaxed text-ink-muted">{project.summary}</p>
              <div className="mt-5">
                <DocumentAction project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mb-6 mt-12 text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">
        Other academic projects
      </h3>
      <div className="grid gap-6 md:grid-cols-3">
        {academicProjects.map((project) => (
          <article key={project.title} className="flex flex-col rounded-xl border border-line bg-white p-6">
            <p className="text-sm text-ink-muted">
              {project.year} · {project.institution}
            </p>
            <h4 className="mt-2 font-serif text-lg font-semibold leading-snug text-ink">{project.title}</h4>
            <p className="mt-3 flex-1 text-ink-muted">{project.summary}</p>
            <div className="mt-5">
              <DocumentAction project={project} />
            </div>
          </article>
        ))}
      </div>

      <h3 className="mb-6 mt-12 text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">Conferences</h3>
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
