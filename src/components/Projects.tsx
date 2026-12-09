import React, { useEffect, useState } from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import Section from '@/components/Section';
import { ThesisEndorsement } from '@/components/Endorsement';
import { asset } from '@/lib/site';
import { useI18n } from '@/i18n/context';
import type { FigureId, PlaceId, ProjectId } from '@/i18n/types';

// Titles are the documents' own titles (all in English), so they are not translated.
// Labels, summaries, methods and figure text come from the language files, keyed by id.
type Project = {
  id: ProjectId;
  // anchor is the link target for the "See the project" links in Education.tsx.
  anchor?: string;
  title: string;
  place: PlaceId;
  year: string;
  pdf: string;
  figures?: { id: FigureId; src: string }[];
};

type OpenPdf = { src: string; title: string };

const dissertations: Project[] = [
  {
    id: "mscDissertation",
    anchor: "project-msc-dissertation",
    title: "Commerce and community: Understanding municipal markets as key infrastructures for neighbourhood social capital in Barcelona",
    place: "groningen",
    year: "2025",
    pdf: asset("pdfs/msc_thesis.pdf")
  },
  {
    id: "preMscDissertation",
    anchor: "project-pre-msc-dissertation",
    title: "Addressing soundscape deterioration: Strategies for mitigating noise pollution in areas affected by overtourism",
    place: "groningen",
    year: "2024",
    pdf: asset("pdfs/pre_msc_thesis.pdf"),
    figures: [
      { id: "finalDesignMap", src: asset("images/pre-msc/final-design-map.webp") },
      { id: "accessPointsMap", src: asset("images/pre-msc/access-points-map.webp") },
      { id: "soundmaps", src: asset("images/pre-msc/soundmaps.webp") }
    ]
  },
  {
    id: "bscDissertation",
    anchor: "project-bsc-dissertation",
    title: "The UN’s Sustainable Development Target 6.5 in Geneva: Transboundary water management in Greater Geneva, a modern case study of hydro diplomacy",
    place: "upf",
    year: "2023",
    pdf: asset("pdfs/bsc_disseration.pdf")
  }
];

const academicProjects: Project[] = [
  {
    id: "livingLab",
    anchor: "project-living-lab",
    title: "Back to our roots: Marketing and engagement handbook for Tuinderij De Heerd",
    place: "groningen",
    year: "2025",
    pdf: asset("pdfs/living_lab.pdf"),
    figures: [
      { id: "trifoldOutside", src: asset("images/living-lab/trifold-outside.jpg") },
      { id: "trifoldInside", src: asset("images/living-lab/trifold-inside.jpg") }
    ]
  },
  {
    id: "sneek",
    title: "Policy Advice: Sneek’s car-free policy",
    place: "groningen",
    year: "2025",
    pdf: asset("pdfs/car_free_policy.pdf")
  },
  {
    id: "placemaking",
    title: "New life to vacant spaces through community-centred placemaking: The case of the Hostafrancs market",
    place: "groningen",
    year: "2025",
    pdf: asset("pdfs/placemaking.pdf")
  },
  {
    id: "alpineBiodiversity",
    title: "Loss of biodiversity in the Alpine region",
    place: "groningen",
    year: "2025",
    pdf: asset("pdfs/biodiversity_loss.pdf")
  }
];

const conferences: { title: string; place: PlaceId; year: string }[] = [
  { title: "GeoPromotion", place: "groningen", year: "2024/2025" },
  { title: "Youth Forum on Climate in the Mediterranean +25", place: "upf", year: "2020" }
];

const GroupHeading = ({ children, first }: { children: React.ReactNode; first?: boolean }) => (
  <h3 className={`mb-6 text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted ${first ? '' : 'mt-12'}`}>
    {children}
  </h3>
);

const ProjectCard = ({ project, onOpen }: { project: Project; onOpen: (pdf: OpenPdf) => void }) => {
  const { t } = useI18n();
  const text = t.projects.items[project.id];

  return (
    <article
      id={project.anchor}
      className="grid gap-4 rounded-xl border border-line bg-white p-6 md:grid-cols-[180px_1fr] md:gap-8 md:p-8"
    >
      <div>
        <p className="font-semibold text-forest">{text.label}</p>
        <p className="mt-1 text-sm text-ink-muted">{t.places[project.place].name}</p>
        <p className="mt-1 text-sm text-ink-muted">{project.year}</p>
        <p className="mt-1 text-sm text-ink-muted">{text.context}</p>
      </div>
      <div className="min-w-0">
        <h4 lang="en" className="font-serif text-xl font-semibold leading-snug text-ink">{project.title}</h4>
        <p className="mt-3 max-w-prose text-justify hyphens-auto leading-relaxed text-ink-muted">{text.summary}</p>
        {project.id === 'mscDissertation' && <ThesisEndorsement />}

        {project.figures && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.figures.map((fig) => {
              const figText = t.projects.figures[fig.id];
              return (
                <figure key={fig.id} className="overflow-hidden rounded-lg border border-line bg-white">
                  <a href={fig.src} target="_blank" rel="noopener noreferrer" className="block">
                    <img
                      src={fig.src}
                      alt={figText.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full bg-white object-contain transition-opacity hover:opacity-90"
                    />
                  </a>
                  <figcaption className="border-t border-line px-3 py-2 text-xs leading-relaxed text-ink-muted">
                    {figText.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.projects.methodsLabel}>
          {text.methods.map((method) => (
            <li key={method} className="rounded-full bg-sage-light px-3 py-1.5 text-sm text-forest">
              {method}
            </li>
          ))}
        </ul>

        <div className="mt-5">
          <button
            type="button"
            className="inline-flex items-center gap-2 font-medium text-forest underline-offset-4 hover:underline"
            onClick={() => onOpen({ src: project.pdf, title: project.title })}
          >
            <FileText size={18} aria-hidden="true" />
            {t.projects.readDocument}
            {t.common.inEnglish && <span className="font-normal text-ink-muted">{t.common.inEnglish}</span>}
          </button>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const { t } = useI18n();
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

  return (
    <Section id="projects" eyebrow={t.nav.sections.projects} title={t.projects.title}>
      <GroupHeading first>{t.projects.dissertations}</GroupHeading>
      <div className="space-y-6">
        {dissertations.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setOpenPdf} />
        ))}
      </div>

      <GroupHeading>{t.projects.academicProjects}</GroupHeading>
      <div className="space-y-6">
        {academicProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setOpenPdf} />
        ))}
      </div>

      <GroupHeading>{t.projects.conferences}</GroupHeading>
      <ul className="divide-y divide-line rounded-xl border border-line bg-white">
        {conferences.map((conf) => (
          <li key={conf.title} className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p lang="en" className="font-medium text-ink">{conf.title}</p>
              <p className="text-sm text-ink-muted">{t.places[conf.place].name}</p>
            </div>
            <p className="text-sm font-medium text-forest">{conf.year}</p>
          </li>
        ))}
      </ul>

      <Dialog open={!!openPdf} onOpenChange={(open) => !open && closeViewer()}>
        <DialogContent className="flex h-[90vh] w-[95vw] max-w-5xl flex-col gap-3 p-4 sm:p-6">
          <DialogTitle lang="en" className="pr-8 font-serif text-lg leading-snug text-ink">{openPdf?.title}</DialogTitle>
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
                {t.projects.openInNewTab}
              </a>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
};

export default Projects;
