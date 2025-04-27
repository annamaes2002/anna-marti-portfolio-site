
import React from 'react';

const Education = () => {
  const education = [
    {
      degree: "MSc Society, Sustainability and Planning",
      school: "University of Groningen",
      period: "2024-2025",
      details: ["Impact Assessment & Policy Evaluation", "Planning Theory"]
    },
    {
      degree: "Pre-MSc Society, Sustainability and Planning",
      school: "University of Groningen",
      period: "2023-2024",
      grade: "Average grade: 8.16",
      details: ["Statistics I", "Methods for Academic Research"]
    },
    {
      degree: "BSc Global Studies",
      school: "Pompeu Fabra University",
      period: "2020-2023",
      grade: "Average grade: 8.4",
      details: ["Data Analysis", "International Environmental Law"]
    }
  ];

  return (
    <section className="py-20 bg-white" id="education">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-text-primary">Education</h2>
        <div className="space-y-12">
          {education.map((edu, index) => (
            <div key={index} className="border-l-4 border-primary pl-6 animate-fade-in">
              <h3 className="text-xl font-semibold text-text-primary">{edu.degree}</h3>
              <p className="text-gray-600 mt-1">{edu.school}</p>
              <p className="text-primary mt-1">{edu.period}</p>
              {edu.grade && <p className="text-gray-600 mt-1">{edu.grade}</p>}
              <ul className="mt-2 space-y-1">
                {edu.details.map((detail, idx) => (
                  <li key={idx} className="text-gray-600">• {detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
