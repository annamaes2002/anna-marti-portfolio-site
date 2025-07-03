
import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: "Secretary",
      company: "Master Network Committee FSS",
      type: "Executive Committee member",
      period: "Oct 2024 - Present",
      skills: ["Project management", "Communication", "Agenda"]
    }, 
    {
      title: "Accounting Assistant",
      company: "Estapé-Mir S.L.",
      type: "Internship",
      period: "Jul 2024 - Aug 2024",
      skills: ["Office administration", "Microsoft Excel", "Accounting"]
    },
    {
      title: "Waitress",
      company: "Cato Catering", 
      type: "Part-time job",
      period: "Sep 2024 - Jul 2025",
      skills: ["Customer service", "Teamwork", "Multitasking"]
    },
   
    {
      title: "English Translator",
      company: "UN Volunteers Europe and Central Asia",
      type: "Volunteering",
      period: "Jul 2023 - Aug 2023",
      skills: ["Intercultural skills", "Advanced language proficiency", "Attention to detail"]
    }
  ];

  return (
    <section className="py-20 bg-secondary" id="experience">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-text-primary">Professional Experience</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md animate-fade-in">
              <h3 className="text-xl font-semibold text-text-primary">{exp.title}</h3>
              <p className="text-primary mt-1">{exp.company}</p>
              <p className="text-primary mt-1 font-semibold">{exp.type}</p>
              <p className="text-gray-600 mt-1">{exp.period}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.skills.map((skill, idx) => (
                  <span key={idx} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
