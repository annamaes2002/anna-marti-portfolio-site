import React from 'react';
import { Download, Linkedin, Mail, MapPin } from 'lucide-react';
import { CV_URL, EMAIL, LINKEDIN_URL } from '@/lib/site';
import Section from '@/components/Section';

const facts = [
  { label: 'Based in', value: 'Manchester, UK' },
  { label: 'Degree', value: 'MSc Society, Sustainability and Planning' },
  { label: 'Languages', value: 'Catalan, Spanish, English, French' },
  { label: 'Membership', value: 'ISEP' },
];

const Hero = () => {
  return (
    <>
      <section id="top" className="bg-paper pt-24 pb-14 md:pt-28 md:pb-16">
        <div className="container grid items-center gap-12 md:grid-cols-[1.6fr_1fr] md:gap-12">
          <div className="motion-safe:animate-fade-in">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">
              Graduate Consultant
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Anna Martí Estapé
            </h1>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink-muted sm:text-xl">
              Urban sustainability and social impact. I study how community-centred approaches and
              placemaking strengthen the relationship between people and the places they live in.
            </p>
            <p className="mt-5 flex items-center gap-2 text-ink-muted">
              <MapPin size={18} aria-hidden="true" />
              Manchester, UK
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-md bg-forest px-5 py-3 font-medium text-white transition-colors hover:bg-forest-dark"
              >
                <Mail size={18} aria-hidden="true" />
                Get in touch
              </a>
              <a
                href={CV_URL}
                download
                className="inline-flex items-center gap-2 rounded-md border border-forest px-5 py-3 font-medium text-forest transition-colors hover:bg-sage-light"
              >
                <Download size={18} aria-hidden="true" />
                Download CV
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md px-5 py-3 font-medium text-ink-muted transition-colors hover:text-forest"
              >
                <Linkedin size={18} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xs motion-safe:animate-fade-in">
            <img
              src="/lovable-uploads/28f54e67-3f4b-4d6e-9d96-4f540df27d88.png"
              alt="Portrait of Anna Martí Estapé"
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-lg ring-1 ring-line"
            />
          </div>
        </div>
      </section>

      <Section id="about" eyebrow="About" title="Profile">
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="max-w-prose space-y-4 text-lg leading-relaxed text-ink-muted">
            <p>
              MSc graduate in Society, Sustainability and Planning (University of Groningen), with
              coursework spanning impact assessment, policy evaluation, neighbourhood revitalisation,
              and living lab approaches.
            </p>
            <p>
              My work sits at the intersection of urban planning, social impact, and sustainability.
              More specifically, I am drawn to understanding how the relationship between people and
              the spaces they inhabit can be strengthened through community-centred approaches and
              placemaking.
            </p>
            <p>
              To explore these questions, I am comfortable working both analytically, drawing on tools
              such as R-Studio, Stata, and CBA/MCA frameworks, and qualitatively, through stakeholder
              engagement and participatory research methods. I have applied this combination across
              projects on social cohesion, noise pollution, and transboundary water governance.
            </p>
            <p>
              Fluent in four languages and used to working across multicultural contexts, I am looking
              for graduate roles in urban planning, social impact, or sustainability consulting
              internationally.
            </p>
          </div>

          <dl className="h-fit divide-y divide-line rounded-xl border border-line bg-paper">
            {facts.map((fact) => (
              <div key={fact.label} className="px-6 py-4">
                <dt className="text-sm font-medium text-ink-muted">{fact.label}</dt>
                <dd className="mt-1 font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  );
};

export default Hero;
