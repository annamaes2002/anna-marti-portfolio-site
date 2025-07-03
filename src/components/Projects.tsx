import React, { useState, useEffect } from 'react';

const Projects = () => {
  const [openPdf, setOpenPdf] = useState<string | null>(null);

  // Handle Esc key to close modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  // Handle browser back button
  useEffect(() => {
    if (openPdf) {
      window.history.pushState({ pdfOpen: true }, '');
    }

    const handlePopState = () => {
      if (openPdf) setOpenPdf(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [openPdf]);

  const closeModal = () => {
    setOpenPdf(null);
    if (window.history.state?.pdfOpen) {
      window.history.back();
    }
  };

  // Categorized project lists
  const dissertations = [
    {
      title: "Pre-MSc Dissertation: Addressing soundscape deterioration: Strategies for mitigating noise pollution in areas affected by overtourism",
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
      year: "2024"
    },
    {
      title: "BSc Dissertation: The UN’s Sustainable Development Target 6.5 in Geneva: Transboundary water management in Greater Geneva, a modern case study of hydro diplomacy",
      institution: "Pompeu Fabra University",
      pdf: "pdfs/bsc_disseration.pdf",
      year: "2023"
    },
    {
      title: "MSc Dissertation: Commerce and community: Understanding municipal markets as key infrastructures for neighbourhood social capital in Barcelona",
      institution: "University of Groningen",
      pdf: "pdfs/msc_thesis.pdf",
      year: "2025"
    }
    
  ];

  const conferences = [
    {
      title: "GeoPromotion",
      institution: "University of Groningen",
      description: "Conference participation",
      year: "2024/2025"
    },
    {
      title: "Youth Forum on Climate in the Mediterranean +25",
      institution: "Pompeu Fabra University",
      description: "Conference participation",
      year: "2020"
    }
  ];

  const academicProjects = [
    {
      title: "Policy Advice: Sneek’s car-free policy",
      institution: "University of Groningen",
      pdf: "/pdfs/car_free_policy.pdf",
      year: "2025"
    },
    {
      title: "New life to vacant spaces through community-centred placemaking: The case of the Hostafrancs market",
      institution: "University of Groningen",
      pdf: "/pdfs/placemaking.pdf",
      year: "2025"
    },
    {
      title: "Loss of biodiversity in the Alpine region",
      institution: "University of Groningen",
      pdf: "/pdfs/biodiversity_loss.pdf",
      year: "2025"
    }
  ];

  // Reusable card renderer
  const renderCard = (project: any, index: number) => {
    const isPdf = !!project.pdf;
    return (
      <div
        key={index}
        className={`bg-white p-5 sm:p-6 rounded-lg shadow-md animate-fade-in ${
          isPdf ? 'cursor-pointer' : ''
        }`}
        onClick={() => isPdf && setOpenPdf(project.pdf!)}
      >
        <div className="mb-3">
          <p className="text-lg sm:text-xl font-semibold text-text-primary">{project.title}</p>
          <p className="text-primary font-medium">{project.institution}</p>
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
  };

  return (
    <section className="py-20 bg-secondary" id="projects">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-12 text-text-primary">Projects</h2>

        {/* Dissertations */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-4 text-white">Dissertations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {dissertations.map(renderCard)}
          </div>
        </div>

        {/* Conferences */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-4 text-white">Conferences</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {conferences.map(renderCard)}
          </div>
        </div>

        {/* Academic Projects */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-white">Academic Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {academicProjects.map(renderCard)}
          </div>
        </div>

        {/* Modal Popup */}
        {openPdf && (
          <div
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-40 px-4"
            role="dialog"
            aria-modal="true"
            onClick={closeModal}
          >
            <div
              className="bg-white w-[95%] md:w-[70%] h-[90%] md:h-[75%] rounded-lg shadow-lg relative p-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={encodeURI(openPdf)}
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
