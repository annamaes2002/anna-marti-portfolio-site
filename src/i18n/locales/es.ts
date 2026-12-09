import type { Content } from '../types';

const es: Content = {
  common: {
    skipToContent: "Ir al contenido",
    downloadCv: "Descargar CV",
    inEnglish: "(en inglés)",
    opensInNewTab: "(se abre en una pestaña nueva)"
  },
  places: {
    groningen: { name: "Universidad de Groninga", country: "Países Bajos" },
    upf: { name: "Universitat Pompeu Fabra", country: "España" },
    geneva: { name: "Universidad de Ginebra", country: "Suiza" }
  },
  nav: {
    label: "Principal",
    sections: {
      about: "Sobre mí",
      skills: "Competencias",
      education: "Formación",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto"
    },
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú"
  },
  languageSwitcher: { label: "Idioma" },
  hero: {
    role: "Consultora junior",
    tagline: "Sostenibilidad urbana e impacto social. Estudio cómo los enfoques centrados en la comunidad y el placemaking refuerzan la relación entre las personas y los lugares donde viven.",
    location: "Barcelona, España",
    getInTouch: "Contacta conmigo",
    portraitAlt: "Retrato de Anna Martí Estapé"
  },
  about: {
    title: "Perfil",
    paragraphs: [
      "Graduada del máster en Society, Sustainability and Planning (Universidad de Groninga), trabajo en la intersección entre la planificación urbana, el impacto social y la sostenibilidad. Mi formación ha abarcado la evaluación de impacto, la evaluación de políticas, la revitalización de barrios y la metodología de living lab.",
      "Me siento cómoda trabajando tanto de forma analítica, con herramientas como RStudio y Stata y el análisis coste-beneficio y multicriterio, como cualitativa, mediante la participación de actores y la investigación participativa, y lo he aplicado en proyectos sobre cohesión social, contaminación acústica y gobernanza transfronteriza del agua. Hablo cuatro idiomas con fluidez y estoy acostumbrada a contextos multiculturales. Busco puestos junior en planificación urbana, impacto social o consultoría de sostenibilidad a nivel internacional."
    ],
    facts: [
      { label: "Ubicación", value: "Barcelona, España" },
      { label: "Titulación", value: "MSc Society, Sustainability and Planning" },
      { label: "Idiomas", value: "Catalán, español, inglés, francés" },
      { label: "Afiliación", value: "ISEP" }
    ]
  },
  endorsement: {
    label: "Carta de recomendación",
    role: "Coordinadora del máster",
    thesisSupervisor: "supervisora de mi trabajo de fin de máster",
    readLetter: "Lee la carta completa"
  },
  skills: {
    title: "Competencias e idiomas",
    languagesTitle: "Idiomas",
    languages: [
      { name: "Catalán", level: "C2 certificado" },
      { name: "Español", level: "Nativo" },
      { name: "Inglés", level: "C2 certificado" },
      { name: "Francés", level: "C1 certificado" }
    ],
    technicalTitle: "Herramientas técnicas",
    technical: [
      { name: "Microsoft Office", level: "Experto" },
      { name: "Adobe Illustrator", level: "Avanzado" },
      { name: "RStudio y Stata", level: "Avanzado" },
      { name: "Adobe Photoshop", level: "Avanzado" },
      { name: "SIG / QGIS", level: "Intermedio" }
    ],
    competenciesTitle: "Competencias clave",
    competencies: [
      "Evaluación de impacto (EIA/SIA)",
      "Evaluación de políticas (CBA, MCA, MCCBA)",
      "Participación de actores",
      "Investigación cualitativa",
      "Investigación cuantitativa",
      "Asesoría ESG",
      "Análisis de datos"
    ],
    otherTitle: "Otros",
    other: ["Miembro del ISEP", "Carné de conducir"]
  },
  education: {
    title: "Trayectoria académica",
    finalGrade: (grade) => `Nota final: ${grade}`,
    dissertation: "Trabajo final:",
    supervisor: "Supervisión:",
    seeProject: "Ver el proyecto",
    selectedCourses: "Asignaturas destacadas",
    exchange: "Intercambio",
    exchangeName: "Semestre de intercambio Erasmus",
    showMore: "Más info",
    showLess: "Menos",
    mscFocus: "Formación en evaluación de impacto, evaluación de políticas, revitalización de barrios y metodología de living lab.",
    courses: {
      impactAssessment: "Cómo utilizan los planificadores los estudios de impacto y de evaluación para gestionar la complejidad y la incertidumbre. Incluye la evaluación de impacto social y ambiental, el análisis coste-beneficio social (CBA), el análisis multicriterio (MCA) y el método mixto MCCBA, aplicados a políticas de infraestructuras, vivienda, energía y adaptación climática, y la evaluación ex post de planes ejecutados.",
      livingLabCourse: "Proyecto en equipo para un cliente municipal real. Datos socioespaciales, documentos de políticas, reuniones con el cliente y los actores implicados y la exploración del lugar sirven de base para una propuesta de políticas con una visión para un lugar más sostenible. Se evalúa con la propuesta del equipo, una presentación y un ensayo reflexivo individual.",
      revitalisingNeighbourhoods: "Las políticas de renovación urbana y su efecto en los residentes. Trata qué intervenciones ayudan a revitalizar los barrios, cómo colaboran los actores públicos, privados y cívicos, y cómo se utilizan la habitabilidad, el bienestar y la gentrificación para analizar el cambio en los barrios, comparando la práctica neerlandesa con la de otros países.",
      reinventingPlanning: "Cómo el desarrollo sostenible está haciendo evolucionar la planificación ambiental de una regulación reactiva hacia enfoques más proactivos e integrados. Incluye estrategias de gobernanza para el desarrollo urbano, la naturaleza y la biodiversidad, el cambio climático, la contaminación atmosférica y la energía, y cómo elegir la más adecuada según el problema y el contexto.",
      statistics: "Selección, aplicación e interpretación de estadística descriptiva e inferencial: niveles de medida, muestreo espacial, medidas de tendencia central y de dispersión, pruebas z, pruebas t y sus alternativas no paramétricas, y gestión de datos de investigación. Con R.",
      researchMethods: "El ciclo completo de la investigación cuantitativa: diseñar un estudio, recoger, gestionar y analizar datos, y presentar y discutir los resultados de forma académica, mediante trabajos individuales y en grupo.",
      urbanismPlanning: "La historia y la evolución de las ciudades desde los primeros asentamientos hasta el mundo urbano contemporáneo, y los orígenes de la planificación territorial como disciplina.",
      peoplePlaceCulture: "Geografía cultural: glocalización, desarrollo comunitario en un mundo globalizado y geografías cotidianas de la exclusión. Incluye un proyecto de investigación en grupo sobre un caso geográfico controvertido.",
      legalFoundations: "Los fundamentos jurídicos de la sociedad global contemporánea, combinando el derecho internacional y las relaciones internacionales. Trata la gobernanza global, las fuentes del derecho internacional, la diplomacia, los actores estatales y no estatales, el territorio y el derecho del mar, y los regímenes internacionales de paz y seguridad, derechos humanos, desarrollo sostenible y medio ambiente.",
      geography: "El cambio global y su influencia en retos ambientales como la deforestación, el cambio climático, la destrucción de la capa de ozono y la salud de los océanos. Explora distintas formas de representar el mundo y perspectivas geográficas sobre el paisaje, la conservación, la gestión del territorio y la sostenibilidad, y cómo la globalización y las nuevas tecnologías configuran nuestra experiencia del medio ambiente.",
      dataAnalysis: "Introducción a la estadística descriptiva: recoger, organizar y analizar datos sobre el entorno económico, político y social con STATA. Incluye análisis univariante y bivariante, correlación, series temporales y medidas de desigualdad, con un proyecto en equipo a partir de datos recogidos por los propios estudiantes.",
      economics: "Los marcos básicos del análisis económico (oferta y demanda, imperfecciones del mercado, crecimiento económico y ciclos económicos) como base para entender el comercio y las finanzas globales. Trata por qué comercian los países, el papel del dinero, los tipos de cambio, los mercados financieros internacionales y las tendencias de la desigualdad global.",
      environmentalLaw: "Los principales conceptos y principios del derecho internacional del medio ambiente, cómo surgió y evolucionó, y el papel de los tribunales internacionales. Trata regímenes jurídicos en ámbitos como el cambio climático, la biodiversidad y el agua, y la relación de este derecho con el comercio, la inversión y los derechos humanos.",
      metropole: "La sostenibilidad en la metrópolis transfronteriza del Gran Ginebra, estudiada a través de sus recursos e impartida en parte como taller de campo. Trata la gestión del suelo, las infraestructuras, la movilidad y la protección del medio ambiente, y la gobernanza y las redes de actores detrás del desarrollo urbano."
    }
  },
  experience: {
    title: "Experiencia profesional y de voluntariado",
    items: {
      secretary: {
        title: "Secretaria",
        company: "Master Network Committee FSS",
        type: "Miembro del comité ejecutivo",
        location: "Universidad de Groninga",
        points: [
          "Gestión y coordinación de proyectos en una red de estudiantes de varios másteres.",
          "Comunicación, preparación del orden del día y relación con los actores de los distintos programas."
        ]
      },
      hospitality: {
        title: "Hostelería",
        type: "Diversos puestos, a tiempo parcial y completo",
        location: "Países Bajos, España, Reino Unido",
        points: ["Atención al cliente, trabajo en equipo y gestión de varias tareas a la vez en entornos de ritmo intenso."]
      },
      translator: {
        title: "Traductora de inglés",
        company: "Voluntarios de las Naciones Unidas",
        type: "Voluntariado",
        location: "Oficina Regional para Europa y Asia Central",
        points: [
          "Traducción al inglés para la oficina regional de los Voluntarios de las Naciones Unidas, apoyando la comunicación intercultural y la preparación de documentos en un contexto internacional y multilateral.",
          "Dominio avanzado del idioma y atención al detalle en materiales interculturales."
        ]
      }
    }
  },
  projects: {
    title: "Investigación y trabajos académicos",
    dissertations: "Trabajos finales",
    academicProjects: "Proyectos académicos",
    conferences: "Congresos",
    readDocument: "Leer el documento",
    openInNewTab: "Abrir en una pestaña nueva",
    methodsLabel: "Métodos y herramientas",
    items: {
      mscDissertation: {
        label: "Trabajo de fin de máster",
        context: "Investigación individual",
        summary: "Estudio de la red de mercados municipales de Barcelona como infraestructura social para el capital social de los barrios, combinando observación no participante, entrevistas semiestructuradas y un grupo focal participativo con vecinos y profesionales de los mercados. Los resultados examinan cómo la familiaridad, la interacción cotidiana y el arraigo local contribuyen a la cohesión comunitaria, y proponen estrategias de revitalización basadas en el placemaking y el desarrollo comunitario.",
        methods: ["Entrevistas semiestructuradas", "Observación no participante", "Grupo focal participativo", "Placemaking"]
      },
      preMscDissertation: {
        label: "Trabajo final del premáster",
        context: "Investigación individual",
        summary: "Plan espacial basado en la investigación por diseño para mitigar la contaminación acústica causada por la masificación turística en el Turó de la Rovira de Barcelona, equilibrando el bienestar de los vecinos con la preservación del atractivo turístico del lugar. A partir de marcos teóricos del paisaje sonoro y de casos de estudio internacionales, el diseño combina barreras acústicas, paisajismo estratégico y modificaciones de los puntos de acceso como estrategias espaciales complementarias.",
        methods: ["Investigación por diseño", "Cartografía con ArcGIS", "Cartografía sonora", "Análisis de casos de estudio"]
      },
      bscDissertation: {
        label: "Trabajo de fin de grado",
        context: "Investigación individual",
        summary: "Análisis de los marcos de gobernanza multinivel del agua entre Suiza y Francia, evaluando cómo las estructuras institucionales y las dinámicas entre actores condicionan la cooperación transfronteriza de acuerdo con el ODS 6.5. Incluye recomendaciones prácticas para una gestión sostenible y transfronteriza de los recursos.",
        methods: ["Análisis de gobernanza multinivel", "Análisis de actores", "Recomendaciones de políticas"]
      },
      livingLab: {
        label: "Proyecto Living Lab con cliente",
        context: "Proyecto en grupo, 4 estudiantes · Responsable de eventos",
        summary: "Manual para un cliente real: la Tuinderij De Heerd, un nuevo huerto regenerativo de autocosecha situado sobre un wierde histórico (un antiguo montículo habitado) en Appingedam. Trabajando como una consultora de cuatro personas, el equipo analizó el lugar, su patrimonio y la comunidad local para construir una identidad de marca en torno al eslogan «Terug naar onze roots». El manual plantea una estrategia de participación comunitaria, un plan de redes sociales con plantillas y un programa de actividades en el huerto con presupuesto. Como responsable de eventos, redacté el programa de actividades, dirigí la estrategia de difusión en papel (flyers, folletos y un calendario de distribución local) y contribuí a redactar otros apartados.",
        methods: ["Análisis DAFO", "Prisma de identidad de marca", "Análisis demográfico", "Estrategia de participación comunitaria", "Planificación y presupuesto de eventos"]
      },
      sneek: {
        label: "Asesoramiento de políticas",
        context: "Proyecto en grupo, 4 estudiantes",
        summary: "Propuesta de políticas para reducir el tráfico en el centro de Sneek y mejorar su habitabilidad. El grupo comparó tres alternativas (regulación por zonas y franjas horarias, redirección del tráfico y aparcamientos disuasorios) mediante un análisis multicriterio y un análisis de sensibilidad, y contrastó la opinión pública con una encuesta de Maptionnaire. La propuesta incluye también un plan de participación de actores, una matriz de valoración de impactos y un plan de gestión. La redirección del tráfico resultó la opción más favorable.",
        methods: ["Análisis multicriterio (MCA)", "Análisis de sensibilidad", "Encuesta con Maptionnaire", "Plan de participación de actores", "Matriz de valoración de impactos"]
      },
      placemaking: {
        label: "Propuesta de placemaking",
        context: "Proyecto individual",
        summary: "Propuesta para convertir el sótano vacío del mercado de Hostafrancs de Barcelona en un espacio comunitario polivalente. Basada en las teorías del placemaking, el apego al lugar y el arte participativo, plantea un proceso liderado por la ciudadanía con las autoridades municipales, los trabajadores del mercado, los vecinos y los colectivos vulnerables, mediante arte participativo y talleres de cocreación. Incluye casos de estudio de espacios comunitarios rehabilitados, un plan de participación de actores y una estrategia para extender la propuesta a otros mercados.",
        methods: ["Placemaking", "Arte participativo", "Talleres de cocreación", "Plan de participación de actores", "Análisis de casos de estudio"]
      },
      alpineBiodiversity: {
        label: "Plan estratégico de políticas",
        context: "Proyecto en grupo, 5 estudiantes",
        summary: "Plan estratégico de políticas para hacer frente a la pérdida de biodiversidad en los Alpes dando más poder ejecutivo al Convenio Alpino mediante la colaboración con la Unión Europea, con el objetivo de llegar a un tratado ambiental vinculante para todos los países alpinos. La estrategia de gobernanza multinivel en cinco pasos abarca la identificación del problema, las responsabilidades, los instrumentos obligatorios y los incentivos, la implementación y la evaluación.",
        methods: ["Gobernanza multinivel", "Análisis de actores", "Diseño de políticas", "Evaluación de políticas"]
      }
    },
    figures: {
      finalDesignMap: {
        alt: "Mapa de ArcGIS del Turó de la Rovira con las barreras acústicas y la vegetación propuestas entre la zona de atracción turística y la zona residencial",
        caption: "Mapa del diseño final: barreras acústicas y vegetación entre el espacio turístico y la zona residencial. ArcGIS, escala 1:1170."
      },
      accessPointsMap: {
        alt: "Mapa de ArcGIS de los itinerarios de acceso abiertos y cerrados, los puntos de acceso y las paradas de autobús alrededor del Turó de la Rovira",
        caption: "Mapa del diseño de los puntos de acceso: itinerarios abiertos y cerrados hacia el espacio turístico. ArcGIS, escala 1:4679."
      },
      soundmaps: {
        alt: "Dos mapas sonoros del lugar sobre imagen de satélite, grabados el 11 y el 16 de abril de 2024 y coloreados según el nivel de ruido en decibelios",
        caption: "Mapas sonoros a partir de grabaciones de campo del 11 y el 16 de abril de 2024, nivel de ruido en dB. Aplicación Noise Capture."
      },
      trifoldOutside: {
        alt: "Exterior de un tríptico verde de la Tuinderij De Heerd con el logotipo del huerto, los datos de ubicación y un mapa del lugar numerado y dibujado a mano; el número de teléfono está difuminado",
        caption: "Tríptico, exterior: presentación, datos de contacto y un mapa ilustrado del lugar. Diseño propio."
      },
      trifoldInside: {
        alt: "Interior del tríptico con fotos del huerto y texto en neerlandés sobre el huerto, el voluntariado y su historia",
        caption: "Tríptico, interior: qué es el huerto, cómo participar y su historia. Diseño propio."
      }
    }
  },
  contact: {
    title: "Colaboremos",
    text: "Busco puestos junior en planificación urbana, impacto social o consultoría de sostenibilidad. No dudes en escribirme para colaboraciones u oportunidades.",
    copyEmail: "Copiar correo",
    copied: "Copiado",
    copyPrompt: "Copia mi dirección de correo:"
  }
};

export default es;
