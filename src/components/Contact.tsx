import React from 'react';
import { Download, Linkedin, Mail } from 'lucide-react';
import { CV_URL, EMAIL, LINKEDIN_URL } from '@/lib/site';

const Contact = () => {
  return (
    <>
      <section id="contact" aria-labelledby="contact-heading" className="bg-ink py-14 text-white md:py-20">
        <div className="container max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sage">Contact</p>
          <h2 id="contact-heading" className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
            Let's work together
          </h2>
          <p className="mx-auto mt-5 max-w-prose text-lg leading-relaxed text-white/80">
            I am looking for graduate roles in urban planning, social impact, or sustainability
            consulting. Feel free to reach out for collaborations or opportunities.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-medium text-ink transition-colors hover:bg-sage-light"
            >
              <Mail size={18} aria-hidden="true" />
              {EMAIL}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={CV_URL}
              download
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>
      </section>
      <footer className="bg-ink pb-8 text-center text-sm text-white/70">
        <div className="container border-t border-white/10 pt-8">
          © {new Date().getFullYear()} Anna Martí Estapé
        </div>
      </footer>
    </>
  );
};

export default Contact;
