import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { CV_URL } from '@/lib/site';

const menuItems = [
  { label: 'About', id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // A section counts as active when it crosses a band near the top of the viewport.
      { rootMargin: '-30% 0px -60% 0px' }
    );
    menuItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `text-sm font-medium transition-colors hover:text-forest ${
      active === id ? 'text-forest' : 'text-ink-muted'
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <nav className="container flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="font-serif text-lg font-semibold text-ink">
          Anna Martí Estapé
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {menuItems.map(({ label, id }) => (
            <a key={id} href={`#${id}`} className={linkClass(id)} aria-current={active === id ? 'true' : undefined}>
              {label}
            </a>
          ))}
          <a
            href={CV_URL}
            download
            className="inline-flex items-center gap-2 rounded-md bg-forest px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-forest-dark"
          >
            <Download size={16} aria-hidden="true" />
            Download CV
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white lg:hidden">
          <div className="container flex flex-col py-2">
            {menuItems.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`py-3 ${linkClass(id)}`}
              >
                {label}
              </a>
            ))}
            <a
              href={CV_URL}
              download
              className="my-3 inline-flex items-center justify-center gap-2 rounded-md bg-forest px-4 py-3 text-sm font-medium text-white"
            >
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
