import React, { useState } from 'react';

const Projects = () => {
  const [openPdf, setOpenPdf] = useState<string | null>(null);

  const projects = [
    {
      title: "BSc Dissertation",
      institution: "Pompeu Fabra University",
      pdf: "/pdfs/bsc_dissertation.pdf",
      year: "2024"
    },
    {
      title: "Pre-MSc Dissertation",
      institution: "University of Groningen",
      pdf: "/pdfs/premaster_dissertation.pdf",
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
      pdf: "/pdfs/policy_advice_sneek.pdf",
      year: "2025"
    },
    {
      title: "New life to vacant spaces through community-centred placemaking: The case of the Hostafrancs market",
      institution: "Pompeu Fabra University",
      pdf: "/pdfs/hostafrancs_market.pdf",
      year: "2025"
    },
    {
      title: "Loss of biodiversity in the Alpine region",
      institution: "University of Groningen",
      pdf: "/pdfs/biodiversity_alps.pdf",
      year: "2025"
    }
  ];

  return (
    <section className="py-20 bg-secondary" id="projects">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-text-primary">Academic Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md animate-fade-in cursor-pointer"
              onClick={() => project.pdf && setOpenPdf(project.pdf)}
            >
              <div className="mb-4">
                <p className="text-xl font-semibold text-text-primary">{project.title}</p>
                <p className="text-primary font-semibold">{project.institution}</p>
                <p className="text-gray-600 mt-1">{project.year}</p>
              </div>
              <p className="text-gray-600">
                {project.description || (
                  <span className="underline text-primary hover:text-blue-700">
                    Click to view document
                  </span>
                )}
              </p>
            </div>
          ))}
        </div>

        {/* Modal Popup */}
        {openPdf && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
            <div className="bg-white w-[90%] h-[90%] rounded-lg shadow-lg relative p-4">
              <button
                className="absolute top-4 right-4 text-gray-700 font-bold text-lg"
                onClick={() => setOpenPdf(null)}
              >
                ✕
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
