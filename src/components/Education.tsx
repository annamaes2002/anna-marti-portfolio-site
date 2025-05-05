import React from 'react';

const Education = () => {
  const education = [
    {
      degree: "MSc Society, Sustainability and Planning",
      school: "University of Groningen",
      period: "2024-2025",
      details: [
        { name: "Impact Assessment & Policy Evaluation", url: "https://ocasys.rug.nl/current/catalog/course/GEMIAPE#GEMIAPE.2024-2025.1" },
        { name: "Revitalising Neighbourhoods", url: "https://ocasys.rug.nl/current/catalog/course/GEMRN#GEMRN.2024-2025.1" },
        { name: "Living Lab Sustainable Places", url: "https://ocasys.rug.nl/current/catalog/course/GEMLLSP#GEMLLSP.2024-2025.1" }
      ]
    },
    {
      degree: "Pre-MSc Society, Sustainability and Planning",
      school: "University of Groningen",
      period: "2023-2024",
      grade: "Average grade: 8.16",
      details: [
        { name: "Statistics", url: "https://ocasys.rug.nl/current/catalog/course/GESTAT1#GESTAT1.2024-2025.1" },
        { name: "Methods for Academic Research", url: "https://ocasys.rug.nl/current/catalog/course/GEASRM#GEASRM.2024-2025.1" },
        { name: "Urbanism & Planning", url: "https://ocasys.rug.nl/current/catalog/course/GESP1#GESP1.2024-2025.1" },
        { name: "People, Place and Culture", url: "https://ocasys.rug.nl/current/catalog/course/GEPPLCUL#GEPPLCUL.2024-2025.1" }
      ]
    },
    {
      degree: "BSc Global Studies",
      school: "Pompeu Fabra University",
      period: "2020-2023",
      grade: "Average grade: 8.4",
      details: [
        { name: "Data Analysis", url: "https://www.upf.edu/documents/3395976/4210861/Globals+Studies+contents+subjects+ENG.pdf/3e820309-9975-4fe7-a6e5-1968fd3469fb" },
        { name: "International Environmental Law", url: "https://www.upf.edu/documents/3395976/4210861/Globals+Studies+contents+subjects+ENG.pdf/3e820309-9975-4fe7-a6e5-1968fd3469fb" },
        { name: "International Relations", url: "https://www.upf.edu/documents/3395976/4210861/Globals+Studies+contents+subjects+ENG.pdf/3e820309-9975-4fe7-a6e5-1968fd3469fb" },
        { name: "Economics and International Finance", url: "https://www.upf.edu/documents/3395976/4210861/Globals+Studies+contents+subjects+ENG.pdf/3e820309-9975-4fe7-a6e5-1968fd3469fb" }
      ]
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
              <div className="mt-2 flex gap-x-4 pl-2">
                <ul className="list-disc text-sm text-gray-600 space-y-1 pl-4">
                  {edu.details.slice(0, Math.ceil(edu.details.length / 2)).map((detail, idx) => (
                    <li key={idx}>
                      <a href={detail.url} target="_blank" rel="noopener noreferrer" className="hover:underline text-primary">
                        {detail.name}
                      </a>
                    </li>
                  ))}
                </ul>
                <ul className="list-disc text-sm text-gray-600 space-y-1 pl-4">
                  {edu.details.slice(Math.ceil(edu.details.length / 2)).map((detail, idx) => (
                    <li key={idx}>
                      <a href={detail.url} target="_blank" rel="noopener noreferrer" className="hover:underline text-primary">
                        {detail.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
