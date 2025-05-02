import React, { useState, useEffect } from 'react';

const Projects = () => {
  const [openPdf, setOpenPdf] = useState<string | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPdf(null);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  const projects = [
    {
      title: "BSc Dissertation: The UN’s Sustainable Development Target 6.5 in Geneva: Transboundary water management in Greater Geneva, a modern case study of hydro diplomacy ",
      institution: "Pompeu Fabra University",
      pdf: "/pdfs/DISSERTATION; Anna Martí Estapé.docx (1).pdf",
      year: "2024"
    },
    {
      title: "Pre-MSc Dissertation:Addressing soundscape deterioration: Strategies for mitigating noise pollution in areas affected by overtourism",
      institution: "University of Groningen",
      description: (
        <a
          href="https://frw.studenttheses.ub.rug.nl/4664/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          Click to view document
        </a>
      ),
      year: "2023"
    },
    {
      title: "GeoPromotion",
      institution: "University of Groningen",
      description: "Conference participation",
      year: "2024/2025"
    },
    {
      title: "Youth Forum on Climate in the Mediterranean +25",
      institution: "University of Groningen",
      description: "Conference participation",
      year: "2020"
    },
    {
      title: "Policy Advice: Sneek’s car-free policy",
      institution: "University of Groningen",
      pdf: "/pdfs/Assignment 6_ Policy Advice.pdf",
      year: "2025"
    },
    {
      title: "New life to vacant spaces through community-centred placemaking: The case of the Hostafrancs market",
      institution: "University of Groningen",
      pdf: "/pdfs/Individual Assignment; Anna Martí Estapé (4).pdf",
      year: "2025"
    },
    {
      title: "Loss of biodiversity in the Alpine region",
      institution: "University of Groningen",
      pdf: "/pdfs/REP_ONLY_2.pdf",
      year: "2025"
    }
  ];

  return (
    <section className="py-20 bg-secondary" id="projects">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-text-primary">Academic Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const isPdf = !!project.pdf;

            return (
              <div
                key={index}
                className={`bg-white p-6 rounded-lg shadow-md animate-fade-in ${
                  isPdf ? 'cursor-pointer' : ''
                }`}
                onClick={() => isPdf && setOpenPdf(project.pdf!)}
              >
                <div className="mb-4">
                  <p className="text-xl font-semibold text-text-primary">{project.title}</p>
                  <p className="text-primary font-semibold">{project.institution}</p>
                  <p className="text-gray-600 mt-1">{project.year}</p>
                </div>
                <p className="text-gray-600">
                  {project.description ||
                    (isPdf ? (
                      <span className="underline text-primary hover:text-blue-700">
                        Click to view document
                      </span>
                    ) : null)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Modal Popup */}
        {openPdf && (
          <div
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
            role="dialog"
            aria-modal="true"
          >
            <div className="bg-white w-[90%] h-[90%] rounded-lg shadow-lg relative p-4">
              <button
                className="absolute top-4 right-4 text-gray-700 hover:text-red-600 text-2xl font-bold"
                onClick={() => setOpenPdf(null)}
                aria-label="Close PDF viewer"
              >
                ×
              </button>
              <iframe
                src={openPdf}
                className="w-full h-full border-0 rounded"
                title="PDF Viewer"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
