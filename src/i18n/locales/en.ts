import type { Content } from '../types';

const en: Content = {
  common: {
    skipToContent: "Skip to content",
    downloadCv: "Download CV",
    inEnglish: "",
    opensInNewTab: "(opens in a new tab)"
  },
  places: {
    groningen: { name: "University of Groningen", country: "Netherlands" },
    upf: { name: "Pompeu Fabra University", country: "Spain" },
    geneva: { name: "University of Geneva", country: "Switzerland" }
  },
  nav: {
    label: "Main",
    sections: {
      about: "About",
      skills: "Skills",
      education: "Education",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact"
    },
    openMenu: "Open menu",
    closeMenu: "Close menu"
  },
  languageSwitcher: { label: "Language" },
  hero: {
    role: "Graduate Consultant",
    tagline: "Urban sustainability and social impact. I study how community-centred approaches and placemaking strengthen the relationship between people and the places they live in.",
    location: "Barcelona, Spain",
    getInTouch: "Get in touch",
    portraitAlt: "Portrait of Anna Martí Estapé"
  },
  about: {
    title: "Profile",
    paragraphs: [
      "MSc graduate in Society, Sustainability and Planning (University of Groningen), working at the intersection of urban planning, social impact, and sustainability. My coursework spanned impact assessment, policy evaluation, neighbourhood revitalisation, and living lab approaches.",
      "I am comfortable working both analytically, with tools such as RStudio, Stata, and CBA/MCA frameworks, and qualitatively, through stakeholder engagement and participatory research, and have applied this across projects on social cohesion, noise pollution, and transboundary water governance. Fluent in four languages and used to multicultural contexts, I am looking for graduate roles in urban planning, social impact, or sustainability consulting internationally."
    ],
    facts: [
      { label: "Based in", value: "Barcelona, Spain" },
      { label: "Degree", value: "MSc Society, Sustainability and Planning" },
      { label: "Languages", value: "Catalan, Spanish, English, French" },
      { label: "Membership", value: "ISEP" }
    ]
  },
  endorsement: {
    label: "Letter of recommendation",
    role: "Programme Coordinator, MSc",
    thesisSupervisor: "my MSc thesis supervisor",
    readLetter: "Read the full letter"
  },
  skills: {
    title: "Skills & languages",
    languagesTitle: "Languages",
    languages: [
      { name: "Catalan", level: "C2 certified" },
      { name: "Spanish", level: "Native" },
      { name: "English", level: "C2 certified" },
      { name: "French", level: "C1 certified" }
    ],
    technicalTitle: "Technical skills",
    technical: [
      { name: "Microsoft Office", level: "Expert" },
      { name: "Adobe Illustrator", level: "Proficient" },
      { name: "RStudio & Stata", level: "Proficient" },
      { name: "Adobe Photoshop", level: "Proficient" },
      { name: "GIS / QGIS", level: "Intermediate" }
    ],
    competenciesTitle: "Competencies",
    competencies: [
      "Impact Assessment (EIA/SIA)",
      "Policy Evaluation (CBA, MCA, MCCBA)",
      "Stakeholder Engagement",
      "Qualitative Research",
      "Quantitative Research",
      "ESG Advisory",
      "Data Analysis"
    ],
    otherTitle: "Other",
    other: ["ISEP Membership", "Full clean driver's licence"]
  },
  education: {
    title: "Academic background",
    finalGrade: (grade) => `Final grade: ${grade}`,
    dissertation: "Dissertation:",
    supervisor: "Supervisor:",
    seeProject: "See the project",
    selectedCourses: "Selected courses",
    exchange: "Exchange",
    exchangeName: "Erasmus exchange semester",
    showMore: "About",
    showLess: "Less",
    mscFocus: "Coursework spanning impact assessment, policy evaluation, neighbourhood revitalisation, and living lab approaches.",
    courses: {
      impactAssessment: "How planners use impact and evaluation studies to deal with complexity and uncertainty. Covers social and environmental impact assessment, societal cost-benefit analysis (CBA), multi-criteria analysis (MCA) and the mixed MCCBA method, applied to infrastructure, housing, energy and climate adaptation policy, and ex-post evaluation of realised plans.",
      livingLabCourse: "Team project for a real municipal client. Socio-spatial data, policy documents, client and stakeholder meetings, and site exploration feed into a policy advice with a vision for a more sustainable place. Assessed on the team advice, a presentation and an individual reflective essay.",
      revitalisingNeighbourhoods: "Urban renewal policy and its effect on residents. Covers which interventions help revitalise neighbourhoods, how public, private and civic actors work together, and how liveability, well-being and gentrification are used to analyse neighbourhood change, comparing Dutch practice with other countries.",
      reinventingPlanning: "How sustainable development is shifting environmental planning from reactive regulation towards more proactive, integrated approaches. Covers governance strategies for urban development, nature and biodiversity, climate change, air pollution and energy, and how to choose between them for different issues and circumstances.",
      statistics: "Selecting, applying and interpreting descriptive and inferential statistics: levels of measurement, spatial sampling, measures of centrality and dispersion, z-tests, t-tests and their non-parametric alternatives, and research data management. Carried out in R.",
      researchMethods: "The full quantitative research cycle: designing a study, collecting, managing and analysing data, and reporting and discussing results in an academic way, through individual and group assignments.",
      urbanismPlanning: "The history and evolution of cities from the first settlements to the contemporary urban world, and the origins of spatial planning as a discipline.",
      peoplePlaceCulture: "Cultural geography: glocalisation, community development in a globalising world, and everyday geographies of exclusion. Includes a group research project on a contested geographical case.",
      legalFoundations: "The legal foundations of contemporary global society, combining International Law and International Relations. Covers global governance, the sources of international law, diplomacy, state and non-state actors, territory and the law of the sea, and international regimes for peace and security, human rights, sustainable development and the environment.",
      geography: "Global change and its influence on environmental challenges such as deforestation, climate change, ozone depletion and ocean health. Explores different ways of representing the world and geographical perspectives on landscapes, conservation, land management and sustainability, and how globalisation and new technologies shape our experience of the environment.",
      dataAnalysis: "An introduction to descriptive statistics: collecting, organising and analysing data about the economic, political and social environment, using STATA. Covers univariate and bivariate analysis, correlation, time series and inequality measures, with a team project on self-collected data.",
      economics: "The basic frameworks of economic analysis (supply and demand, market imperfections, economic growth and business cycles) as a foundation for understanding global trade and finance. Covers why countries trade, the role of money, exchange rates, international financial markets and global inequality trends.",
      environmentalLaw: "The main concepts and principles of international environmental law, how it emerged and developed, and the role of international courts and tribunals. Covers legal regimes in areas such as climate change, biodiversity and water, and how this law relates to trade, investment and human rights.",
      metropole: "Sustainability in the cross-border Greater Geneva metropolis, studied through its resources and partly taught as a field workshop. Covers land management, infrastructure, mobility and environmental protection, and the governance and actor networks behind urban development."
    }
  },
  experience: {
    title: "Professional & voluntary experience",
    items: {
      secretary: {
        title: "Secretary",
        company: "Master Network Committee FSS",
        type: "Executive Committee member",
        location: "University of Groningen",
        points: [
          "Project management and coordination across a multi-programme student network.",
          "Communication, agenda-setting, and inter-programme stakeholder engagement."
        ]
      },
      hospitality: {
        title: "Hospitality",
        type: "Diverse roles, both part and full time",
        location: "Netherlands, Spain, United Kingdom",
        points: ["Customer service, teamwork, and multitasking in fast-paced environments."]
      },
      translator: {
        title: "English Translator",
        company: "UN Volunteers",
        type: "Volunteering",
        location: "Europe and Central Asia Regional Office",
        points: [
          "Provided English translation for the UN Volunteers regional office, supporting intercultural communication and document preparation in a multilateral international context.",
          "Applied advanced language proficiency and attention to detail across cross-cultural material."
        ]
      }
    }
  },
  projects: {
    title: "Research & academic work",
    dissertations: "Dissertations",
    academicProjects: "Academic projects",
    conferences: "Conferences",
    readDocument: "Read document",
    openInNewTab: "Open in a new tab",
    methodsLabel: "Methods and tools",
    items: {
      mscDissertation: {
        label: "MSc Dissertation",
        context: "Individual research",
        summary: "Investigated Barcelona's municipal market network as a social infrastructure for neighbourhood social capital, combining non-participant observations, semi-structured interviews, and a participatory focus group with local residents and market professionals. Findings examined how familiarity, routine interaction, and local embeddedness contribute to community cohesion, and produced revitalisation strategies grounded in placemaking and community development approaches.",
        methods: ["Semi-structured interviews", "Non-participant observation", "Participatory focus group", "Placemaking"]
      },
      preMscDissertation: {
        label: "Pre-MSc Dissertation",
        context: "Individual research",
        summary: "Developed a research-by-design spatial plan to mitigate noise pollution caused by overtourism at the Turó de la Rovira in Barcelona, balancing the well-being needs of residents with the preservation of the site's tourist appeal. Drawing on soundscape frameworks and international case studies, the design combined sound barriers, strategic landscape, and access point modifications as complementary spatial strategies.",
        methods: ["Research by design", "ArcGIS mapping", "Soundmapping", "Case study analysis"]
      },
      bscDissertation: {
        label: "BSc Dissertation",
        context: "Individual research",
        summary: "Analysed multi-level water governance frameworks across Switzerland and France, evaluating how institutional structures and stakeholder dynamics shape transboundary cooperation in line with SDG 6.5. Developed practical recommendations for sustainable, cross-border resource management.",
        methods: ["Multi-level governance analysis", "Stakeholder analysis", "Policy recommendations"]
      },
      livingLab: {
        label: "Living Lab client project",
        context: "Group project, 4 students · Event manager",
        summary: "Handbook for a real client: Tuinderij De Heerd, a new regenerative self-harvest garden on a historic wierde in Appingedam. Working as a four-person consultancy, the team analysed the site, its heritage and the local community to build a brand identity around the slogan 'Terug naar onze roots'. The handbook sets out a community engagement strategy, a social media plan with templates, and a costed programme of garden events. As event manager, I wrote the events programme and led the physical publicity strategy (flyers, brochures and a local distribution calendar), and contributed writing to other sections.",
        methods: ["SWOT analysis", "Brand identity prism", "Demographic analysis", "Community engagement strategy", "Event planning and costing"]
      },
      sneek: {
        label: "Policy advice",
        context: "Group project, 4 students",
        summary: "Policy advice on reducing car traffic in the city centre of Sneek to improve liveability. The group compared three alternatives (zone and time-slot regulation, traffic redirection, and park and ride) in a multi-criteria analysis with a sensitivity analysis, and tested public opinion with a Maptionnaire survey. The advice also includes a stakeholder engagement plan, an impact rating matrix and a management plan. Traffic redirection came out as the most favourable option.",
        methods: ["Multi-Criteria Analysis (MCA)", "Sensitivity analysis", "Maptionnaire survey", "Stakeholder engagement plan", "Impact rating matrix"]
      },
      placemaking: {
        label: "Placemaking proposal",
        context: "Individual project",
        summary: "Proposal to turn the vacant basement of the Hostafrancs market in Barcelona into a multifunctional community space. Built on placemaking, place attachment and participatory art theory, it sets out a citizen-led process with municipal authorities, market workers, residents and vulnerable groups, using participatory art and co-creation workshops. Includes case studies of redeveloped communal spaces, a stakeholder engagement plan and a scaling-up strategy for other markets.",
        methods: ["Placemaking", "Participatory art", "Co-creation workshops", "Stakeholder engagement plan", "Case study analysis"]
      },
      alpineBiodiversity: {
        label: "Strategic policy plan",
        context: "Group project, 5 students",
        summary: "Strategic policy plan to address biodiversity loss in the Alps by giving the Alpine Convention more executive power through collaboration with the European Union, aiming at a binding environmental treaty for all Alpine countries. The five-step multi-level governance strategy covers problem identification, responsibilities, mandatory tools and incentives, implementation, and evaluation.",
        methods: ["Multi-level governance", "Stakeholder analysis", "Policy design", "Policy evaluation"]
      }
    },
    figures: {
      finalDesignMap: {
        alt: "ArcGIS map of Turó de la Rovira showing proposed sound barriers and vegetation between the tourist attraction area and the residential area",
        caption: "Final design map: sound barriers and vegetation between the tourist site and the residential area. ArcGIS, scale 1:1,170."
      },
      accessPointsMap: {
        alt: "ArcGIS map of open and closed access routes, access points and bus stops around Turó de la Rovira",
        caption: "Access point design map: open and closed routes to the tourist site. ArcGIS, scale 1:4,679."
      },
      soundmaps: {
        alt: "Two satellite-based soundmaps of the site recorded on 11 and 16 April 2024, coloured by noise level in decibels",
        caption: "Soundmaps from field recordings on 11 and 16 April 2024, noise level in dB. Noise Capture app."
      },
      trifoldOutside: {
        alt: "Outside of a green trifold brochure for Tuinderij De Heerd with the garden's logo, location details and a hand-drawn numbered site map; the phone number is blurred",
        caption: "Trifold brochure, outside: introduction, contact details and an illustrated site map. My design."
      },
      trifoldInside: {
        alt: "Inside of the trifold brochure with garden photos and Dutch text on the garden, volunteering and its history",
        caption: "Trifold brochure, inside: what the garden is, how to join, and its history. My design."
      }
    }
  },
  contact: {
    title: "Let's work together",
    text: "I am looking for graduate roles in urban planning, social impact, or sustainability consulting. Feel free to reach out for collaborations or opportunities.",
    copyEmail: "Copy email",
    copied: "Copied",
    copyPrompt: "Copy my email address:"
  }
};

export default en;
