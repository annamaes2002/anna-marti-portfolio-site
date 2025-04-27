
import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "BSc Dissertation (University of Groningen)",
      description: "Addressing soundscape deterioration: Strategies for mitigating noise pollution in areas affected by overtourism",
      year: "2024"
    },
    {
      title: "BSc Dissertation (Pompeu Fabra University)",
      description: "The UN's Sustainable Development Target 6.5 in Geneva: Transboundary water management in Greater Geneva, a modern case study of hydro diplomacy",
      year: "2023"
    },
    {
      title: "GeoPromotion",
      description: "Conference participation",
      year: "2024/2025"
    },
    {
      title: "Youth Forum on Climate in the Mediterranean +25",
      description: "Conference participation",
      year: "2020"
    }
  ];

  return (
    <section className="py-20 bg-secondary" id="projects">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-text-primary">Academic Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md animate-fade-in">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-text-primary">{project.title}</h3>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                  {project.year}
                </span>
              </div>
              <p className="text-gray-600">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
