import React from 'react';

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  tone?: 'white' | 'paper';
  children: React.ReactNode;
};

const Section = ({ id, eyebrow, title, tone = 'white', children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className={`py-14 md:py-20 ${tone === 'paper' ? 'bg-paper' : 'bg-white'}`}
  >
    <div className="container">
      <div className="mb-8 md:mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">{eyebrow}</p>
        <h2 id={`${id}-heading`} className="mt-3 font-serif text-3xl md:text-4xl font-semibold text-ink">
          {title}
        </h2>
      </div>
      {children}
    </div>
  </section>
);

export default Section;
