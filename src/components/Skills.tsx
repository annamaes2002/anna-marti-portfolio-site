import React from 'react';

const Skills = () => {
  const languages = [
    { name: "Catalan", level: "C2 certified" },
    { name: "Spanish", level: "Native" },
    { name: "English", level: "C2 certified" },
    { name: "French", level: "C1 certified" }
  ];

  const technicalSkills = [
    "R-Studio",
    "Stata",
    "Adobe Illustrator",
    "Adobe Photoshop",
    "GIS",
    "Microsoft Office Package",
    "Data Analysis",
    "Statistics"
  ];

  const interpersonalSkills = [
    "Multidisciplinary analysis",
    "Qualitative analysis",
    "Environmental Impact Assessment",
    "Social Impact Assessment",
    "Driver's license"
  ];

  return (
    <section className="py-20 bg-white" id="skills">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-text-primary">Skills & Languages</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Languages Section */}
          <div className="animate-fade-in">
            <h3 className="text-xl font-semibold mb-6 text-text-primary">Languages</h3>
            <div className="grid grid-cols-2 gap-4">
              {languages.map((lang, index) => (
                <div key={index} className="p-4 bg-secondary rounded-lg">
                  <h4 className="font-medium text-text-primary">{lang.name}</h4>
                  <p className="text-white text-sm">{lang.level}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="animate-fade-in">
            {/* Technical Skills */}
            <h3 className="text-xl font-semibold mb-6 text-text-primary">Technical Skills</h3>
            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((skill, index) => (
                <span key={index} className="bg-primary/10 text-primary px-4 py-2 rounded-full">
                  {skill}
                </span>
              ))}
            </div>

            {/* Divider */}
            <hr className="my-8 border-t border-gray-300" />

            {/* Interpersonal Skills */}
            <h3 className="text-xl font-semibold mb-6 text-text-primary">Interpersonal Skills</h3>
            <div className="flex flex-wrap gap-3">
              {interpersonalSkills.map((skill, index) => (
                <span key={index} className="bg-primary/10 text-primary px-4 py-2 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;