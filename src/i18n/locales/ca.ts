import type { Content } from '../types';

const ca: Content = {
  common: {
    skipToContent: "Vés al contingut",
    downloadCv: "Descarrega el CV",
    inEnglish: "(en anglès)",
    opensInNewTab: "(s’obre en una pestanya nova)"
  },
  places: {
    groningen: { name: "Universitat de Groningen", country: "Països Baixos" },
    upf: { name: "Universitat Pompeu Fabra", country: "Espanya" },
    geneva: { name: "Universitat de Ginebra", country: "Suïssa" }
  },
  nav: {
    label: "Principal",
    sections: {
      about: "Sobre mi",
      skills: "Competències",
      education: "Formació",
      experience: "Experiència",
      projects: "Projectes",
      contact: "Contacte"
    },
    openMenu: "Obre el menú",
    closeMenu: "Tanca el menú"
  },
  languageSwitcher: { label: "Idioma" },
  hero: {
    role: "Consultora júnior",
    tagline: "Sostenibilitat urbana i impacte social. Estudio com els enfocaments centrats en la comunitat i el placemaking enforteixen la relació entre les persones i els llocs on viuen.",
    location: "Barcelona, Espanya",
    getInTouch: "Contacta amb mi",
    portraitAlt: "Retrat de l’Anna Martí Estapé"
  },
  about: {
    title: "Perfil",
    paragraphs: [
      "Graduada del màster en Society, Sustainability and Planning (Universitat de Groningen), treballo en la intersecció entre la planificació urbana, l’impacte social i la sostenibilitat. La meva formació ha abastat l’avaluació d’impacte, l’avaluació de polítiques, la revitalització de barris i la metodologia de living lab.",
      "Em sento còmoda treballant tant de manera analítica, amb eines com RStudio i Stata i l’anàlisi cost-benefici i multicriteri, com qualitativa, mitjançant la participació d’actors i la recerca participativa, i ho he aplicat en projectes sobre cohesió social, contaminació acústica i governança transfronterera de l’aigua. Parlo quatre idiomes amb fluïdesa i estic acostumada a contextos multiculturals. Busco posicions júnior en planificació urbana, impacte social o consultoria de sostenibilitat a escala internacional."
    ],
    facts: [
      { label: "Ubicació", value: "Barcelona, Espanya" },
      { label: "Titulació", value: "MSc Society, Sustainability and Planning" },
      { label: "Idiomes", value: "Català, castellà, anglès, francès" },
      { label: "Afiliació", value: "ISEP" }
    ]
  },
  endorsement: {
    label: "Carta de recomanació",
    role: "Coordinadora del màster",
    thesisSupervisor: "supervisora del meu treball de final de màster",
    readLetter: "Llegeix la carta completa"
  },
  skills: {
    title: "Competències i idiomes",
    languagesTitle: "Idiomes",
    languages: [
      { name: "Català", level: "C2 certificat" },
      { name: "Castellà", level: "Nativa" },
      { name: "Anglès", level: "C2 certificat" },
      { name: "Francès", level: "C1 certificat" }
    ],
    technicalTitle: "Eines tècniques",
    technical: [
      { name: "Microsoft Office", level: "Expert" },
      { name: "Adobe Illustrator", level: "Avançat" },
      { name: "RStudio i Stata", level: "Avançat" },
      { name: "Adobe Photoshop", level: "Avançat" },
      { name: "SIG / QGIS", level: "Intermedi" }
    ],
    competenciesTitle: "Competències clau",
    competencies: [
      "Avaluació d’impacte (EIA/SIA)",
      "Avaluació de polítiques (CBA, MCA, MCCBA)",
      "Participació d’actors",
      "Recerca qualitativa",
      "Recerca quantitativa",
      "Assessorament ESG",
      "Anàlisi de dades"
    ],
    otherTitle: "Altres",
    other: ["Membre de l’ISEP", "Carnet de conduir"]
  },
  education: {
    title: "Trajectòria acadèmica",
    finalGrade: (grade) => `Nota final: ${grade}`,
    dissertation: "Treball final:",
    supervisor: "Supervisió:",
    seeProject: "Mira el projecte",
    selectedCourses: "Assignatures destacades",
    exchange: "Intercanvi",
    exchangeName: "Semestre d’intercanvi Erasmus",
    showMore: "Més info",
    showLess: "Menys",
    mscFocus: "Formació en avaluació d’impacte, avaluació de polítiques, revitalització de barris i metodologia de living lab.",
    courses: {
      impactAssessment: "Com fan servir els planificadors els estudis d’impacte i d’avaluació per gestionar la complexitat i la incertesa. Inclou l’avaluació d’impacte social i ambiental, l’anàlisi cost-benefici social (CBA), l’anàlisi multicriteri (MCA) i el mètode mixt MCCBA, aplicats a polítiques d’infraestructures, habitatge, energia i adaptació climàtica, i l’avaluació ex post de plans executats.",
      livingLabCourse: "Projecte en equip per a un client municipal real. Dades socioespacials, documents de polítiques, reunions amb el client i els actors implicats i l’exploració del lloc serveixen de base per a una proposta de polítiques amb una visió per a un lloc més sostenible. S’avalua amb la proposta de l’equip, una presentació i un assaig reflexiu individual.",
      revitalisingNeighbourhoods: "Les polítiques de renovació urbana i el seu efecte en els residents. Tracta quines intervencions ajuden a revitalitzar els barris, com col·laboren els actors públics, privats i cívics, i com s’utilitzen l’habitabilitat, el benestar i la gentrificació per analitzar el canvi als barris, comparant la pràctica neerlandesa amb la d’altres països.",
      reinventingPlanning: "Com el desenvolupament sostenible està fent evolucionar la planificació ambiental d’una regulació reactiva cap a enfocaments més proactius i integrats. Inclou estratègies de governança per al desenvolupament urbà, la natura i la biodiversitat, el canvi climàtic, la contaminació atmosfèrica i l’energia, i com triar-ne la més adequada segons el problema i el context.",
      statistics: "Selecció, aplicació i interpretació d’estadística descriptiva i inferencial: nivells de mesura, mostreig espacial, mesures de tendència central i de dispersió, proves z, proves t i les seves alternatives no paramètriques, i gestió de dades de recerca. Amb R.",
      researchMethods: "El cicle complet de la recerca quantitativa: dissenyar un estudi, recollir, gestionar i analitzar dades, i presentar i discutir els resultats de manera acadèmica, mitjançant treballs individuals i en grup.",
      urbanismPlanning: "La història i l’evolució de les ciutats des dels primers assentaments fins al món urbà contemporani, i els orígens de la planificació territorial com a disciplina.",
      peoplePlaceCulture: "Geografia cultural: glocalització, desenvolupament comunitari en un món globalitzat i geografies quotidianes de l’exclusió. Inclou un projecte de recerca en grup sobre un cas geogràfic controvertit.",
      legalFoundations: "Els fonaments jurídics de la societat global contemporània, combinant el dret internacional i les relacions internacionals. Tracta la governança global, les fonts del dret internacional, la diplomàcia, els actors estatals i no estatals, el territori i el dret del mar, i els règims internacionals de pau i seguretat, drets humans, desenvolupament sostenible i medi ambient.",
      geography: "El canvi global i la seva influència en reptes ambientals com la desforestació, el canvi climàtic, la destrucció de la capa d’ozó i la salut dels oceans. Explora diferents maneres de representar el món i perspectives geogràfiques sobre el paisatge, la conservació, la gestió del territori i la sostenibilitat, i com la globalització i les noves tecnologies configuren la nostra experiència del medi ambient.",
      dataAnalysis: "Introducció a l’estadística descriptiva: recollir, organitzar i analitzar dades sobre l’entorn econòmic, polític i social amb STATA. Inclou anàlisi univariant i bivariant, correlació, sèries temporals i mesures de desigualtat, amb un projecte en equip a partir de dades recollides pels mateixos estudiants.",
      economics: "Els marcs bàsics de l’anàlisi econòmica (oferta i demanda, imperfeccions del mercat, creixement econòmic i cicles econòmics) com a base per entendre el comerç i les finances globals. Tracta per què comercien els països, el paper dels diners, els tipus de canvi, els mercats financers internacionals i les tendències de la desigualtat global.",
      environmentalLaw: "Els conceptes i principis principals del dret internacional del medi ambient, com va sorgir i evolucionar, i el paper dels tribunals internacionals. Tracta règims jurídics en àmbits com el canvi climàtic, la biodiversitat i l’aigua, i la relació d’aquest dret amb el comerç, la inversió i els drets humans.",
      metropole: "La sostenibilitat a la metròpoli transfronterera del Gran Ginebra, estudiada a través dels seus recursos i impartida en part com a taller de camp. Tracta la gestió del sòl, les infraestructures, la mobilitat i la protecció del medi ambient, i la governança i les xarxes d’actors darrere del desenvolupament urbà."
    }
  },
  experience: {
    title: "Experiència professional i de voluntariat",
    items: {
      secretary: {
        title: "Secretària",
        company: "Master Network Committee FSS",
        type: "Membre del comitè executiu",
        location: "Universitat de Groningen",
        points: [
          "Gestió i coordinació de projectes en una xarxa d’estudiants de diversos màsters.",
          "Comunicació, preparació de l’ordre del dia i relació amb els actors dels diferents programes."
        ]
      },
      hospitality: {
        title: "Hostaleria",
        type: "Diverses funcions, a temps parcial i complet",
        location: "Països Baixos, Espanya, Regne Unit",
        points: ["Atenció al client, treball en equip i gestió de diverses tasques alhora en entorns de ritme intens."]
      },
      translator: {
        title: "Traductora d’anglès",
        company: "Voluntaris de les Nacions Unides",
        type: "Voluntariat",
        location: "Oficina Regional per a Europa i Àsia Central",
        points: [
          "Traducció a l’anglès per a l’oficina regional dels Voluntaris de les Nacions Unides, donant suport a la comunicació intercultural i a la preparació de documents en un context internacional i multilateral.",
          "Domini avançat de l’idioma i atenció al detall en materials interculturals."
        ]
      }
    }
  },
  projects: {
    title: "Recerca i treballs acadèmics",
    dissertations: "Treballs finals",
    academicProjects: "Projectes acadèmics",
    conferences: "Congressos",
    readDocument: "Llegeix el document",
    openInNewTab: "Obre en una pestanya nova",
    methodsLabel: "Mètodes i eines",
    items: {
      mscDissertation: {
        label: "Treball de fi de màster",
        context: "Recerca individual",
        summary: "Estudi de la xarxa de mercats municipals de Barcelona com a infraestructura social per al capital social dels barris, combinant observació no participant, entrevistes semiestructurades i un grup focal participatiu amb veïns i professionals dels mercats. Els resultats examinen com la familiaritat, la interacció quotidiana i l’arrelament local contribueixen a la cohesió comunitària, i proposen estratègies de revitalització basades en el placemaking i el desenvolupament comunitari.",
        methods: ["Entrevistes semiestructurades", "Observació no participant", "Grup focal participatiu", "Placemaking"]
      },
      preMscDissertation: {
        label: "Treball final del premàster",
        context: "Recerca individual",
        summary: "Pla espacial basat en la recerca per disseny per mitigar la contaminació acústica causada per la massificació turística al Turó de la Rovira de Barcelona, equilibrant el benestar dels veïns amb la preservació de l’atractiu turístic del lloc. A partir de marcs teòrics del paisatge sonor i de casos d’estudi internacionals, el disseny combina barreres acústiques, paisatgisme estratègic i modificacions dels punts d’accés com a estratègies espacials complementàries.",
        methods: ["Recerca per disseny", "Cartografia amb ArcGIS", "Cartografia sonora", "Anàlisi de casos d’estudi"]
      },
      bscDissertation: {
        label: "Treball de fi de grau",
        context: "Recerca individual",
        summary: "Anàlisi dels marcs de governança multinivell de l’aigua entre Suïssa i França, avaluant com les estructures institucionals i les dinàmiques entre actors condicionen la cooperació transfronterera d’acord amb l’ODS 6.5. Inclou recomanacions pràctiques per a una gestió sostenible i transfronterera dels recursos.",
        methods: ["Anàlisi de governança multinivell", "Anàlisi d’actors", "Recomanacions de polítiques"]
      },
      livingLab: {
        label: "Projecte Living Lab amb client",
        context: "Projecte en grup, 4 estudiants · Responsable d’esdeveniments",
        summary: "Manual per a un client real: la Tuinderij De Heerd, un nou hort regeneratiu d’autocollita situat sobre un wierde històric (un antic turó habitat) a Appingedam. Treballant com una consultoria de quatre persones, l’equip va analitzar el lloc, el seu patrimoni i la comunitat local per construir una identitat de marca al voltant de l’eslògan «Terug naar onze roots». El manual planteja una estratègia de participació comunitària, un pla de xarxes socials amb plantilles i un programa d’activitats a l’hort amb pressupost. Com a responsable d’esdeveniments, vaig redactar el programa d’activitats, vaig dirigir l’estratègia de difusió en paper (flyers, fulletons i un calendari de distribució local) i vaig contribuir a redactar altres apartats.",
        methods: ["Anàlisi DAFO", "Prisma d’identitat de marca", "Anàlisi demogràfica", "Estratègia de participació comunitària", "Planificació i pressupost d’esdeveniments"]
      },
      sneek: {
        label: "Assessorament de polítiques",
        context: "Projecte en grup, 4 estudiants",
        summary: "Proposta de polítiques per reduir el trànsit al centre de Sneek i millorar-ne l’habitabilitat. El grup va comparar tres alternatives (regulació per zones i franges horàries, redirecció del trànsit i aparcaments dissuasius) amb una anàlisi multicriteri i una anàlisi de sensibilitat, i va contrastar l’opinió pública amb una enquesta de Maptionnaire. La proposta inclou també un pla de participació d’actors, una matriu de valoració d’impactes i un pla de gestió. La redirecció del trànsit va resultar l’opció més favorable.",
        methods: ["Anàlisi multicriteri (MCA)", "Anàlisi de sensibilitat", "Enquesta amb Maptionnaire", "Pla de participació d’actors", "Matriu de valoració d’impactes"]
      },
      placemaking: {
        label: "Proposta de placemaking",
        context: "Projecte individual",
        summary: "Proposta per convertir el soterrani buit del mercat d’Hostafrancs de Barcelona en un espai comunitari polivalent. Basada en les teories del placemaking, l’arrelament al lloc i l’art participatiu, planteja un procés liderat per la ciutadania amb les autoritats municipals, els treballadors del mercat, els veïns i els col·lectius vulnerables, mitjançant art participatiu i tallers de cocreació. Inclou casos d’estudi d’espais comunitaris rehabilitats, un pla de participació d’actors i una estratègia per estendre la proposta a altres mercats.",
        methods: ["Placemaking", "Art participatiu", "Tallers de cocreació", "Pla de participació d’actors", "Anàlisi de casos d’estudi"]
      },
      alpineBiodiversity: {
        label: "Pla estratègic de polítiques",
        context: "Projecte en grup, 5 estudiants",
        summary: "Pla estratègic de polítiques per fer front a la pèrdua de biodiversitat als Alps donant més poder executiu al Conveni Alpí mitjançant la col·laboració amb la Unió Europea, amb l’objectiu d’arribar a un tractat ambiental vinculant per a tots els països alpins. L’estratègia de governança multinivell en cinc passos abasta la identificació del problema, les responsabilitats, els instruments obligatoris i els incentius, la implementació i l’avaluació.",
        methods: ["Governança multinivell", "Anàlisi d’actors", "Disseny de polítiques", "Avaluació de polítiques"]
      }
    },
    figures: {
      finalDesignMap: {
        alt: "Mapa d’ArcGIS del Turó de la Rovira amb les barreres acústiques i la vegetació proposades entre la zona d’atracció turística i la zona residencial",
        caption: "Mapa del disseny final: barreres acústiques i vegetació entre l’espai turístic i la zona residencial. ArcGIS, escala 1:1170."
      },
      accessPointsMap: {
        alt: "Mapa d’ArcGIS dels itineraris d’accés oberts i tancats, els punts d’accés i les parades d’autobús al voltant del Turó de la Rovira",
        caption: "Mapa del disseny dels punts d’accés: itineraris oberts i tancats cap a l’espai turístic. ArcGIS, escala 1:4679."
      },
      soundmaps: {
        alt: "Dos mapes sonors del lloc sobre imatge de satèl·lit, enregistrats l’11 i el 16 d’abril de 2024 i acolorits segons el nivell de soroll en decibels",
        caption: "Mapes sonors a partir d’enregistraments de camp de l’11 i el 16 d’abril de 2024, nivell de soroll en dB. Aplicació Noise Capture."
      },
      trifoldOutside: {
        alt: "Exterior d’un tríptic verd de la Tuinderij De Heerd amb el logotip de l’hort, les dades d’ubicació i un mapa del lloc numerat i dibuixat a mà; el número de telèfon està difuminat",
        caption: "Tríptic, exterior: presentació, dades de contacte i un mapa il·lustrat del lloc. Disseny meu."
      },
      trifoldInside: {
        alt: "Interior del tríptic amb fotos de l’hort i text en neerlandès sobre l’hort, el voluntariat i la seva història",
        caption: "Tríptic, interior: què és l’hort, com participar-hi i la seva història. Disseny meu."
      }
    }
  },
  contact: {
    title: "Col·laborem",
    text: "Busco posicions júnior en planificació urbana, impacte social o consultoria de sostenibilitat. No dubtis a contactar-me per a col·laboracions o oportunitats.",
    copyEmail: "Copia el correu",
    copied: "Copiat",
    copyPrompt: "Copia la meva adreça de correu:"
  }
};

export default ca;
