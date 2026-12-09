import type { Content } from '../types';
import { frenchSpacing } from '../typography';

// Write ordinary spaces before : ; ? ! and inside « »; frenchSpacing makes them non-breaking.
const fr: Content = {
  common: {
    skipToContent: "Aller au contenu",
    downloadCv: "Télécharger le CV",
    inEnglish: "(en anglais)",
    opensInNewTab: "(s’ouvre dans un nouvel onglet)"
  },
  places: {
    groningen: { name: "Université de Groningue", country: "Pays-Bas" },
    upf: { name: "Université Pompeu Fabra", country: "Espagne" },
    geneva: { name: "Université de Genève", country: "Suisse" }
  },
  nav: {
    label: "Principale",
    sections: {
      about: "À propos",
      skills: "Compétences",
      education: "Formation",
      experience: "Expérience",
      projects: "Projets",
      contact: "Contact"
    },
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu"
  },
  languageSwitcher: { label: "Langue" },
  hero: {
    role: "Consultante junior",
    tagline: "Durabilité urbaine et impact social. J’étudie comment les approches centrées sur la communauté et le placemaking renforcent le lien entre les habitants et les lieux où ils vivent.",
    location: "Barcelone, Espagne",
    getInTouch: "Me contacter",
    portraitAlt: "Portrait d’Anna Martí Estapé"
  },
  about: {
    title: "Profil",
    paragraphs: [
      "Diplômée du master Society, Sustainability and Planning (Université de Groningue), je travaille à la croisée de l’urbanisme, de l’impact social et de la durabilité. Ma formation a porté sur l’évaluation d’impact, l’évaluation des politiques publiques, la revitalisation des quartiers et les démarches de living lab.",
      "J’aime travailler aussi bien de manière analytique, avec des outils comme RStudio, Stata et l’analyse coûts-bénéfices et multicritère, que qualitative, par la concertation avec les parties prenantes et la recherche participative. J’ai appliqué ces approches à des projets sur la cohésion sociale, la pollution sonore et la gouvernance transfrontalière de l’eau. Parlant couramment quatre langues et habituée aux contextes multiculturels, je recherche un premier poste en urbanisme, en impact social ou en conseil en durabilité, à l’international."
    ],
    facts: [
      { label: "Basée à", value: "Barcelone, Espagne" },
      { label: "Diplôme", value: "MSc Society, Sustainability and Planning" },
      { label: "Langues", value: "Catalan, espagnol, anglais, français" },
      { label: "Adhésion", value: "ISEP" }
    ]
  },
  endorsement: {
    label: "Lettre de recommandation",
    role: "Coordinatrice du master",
    thesisSupervisor: "directrice de mon mémoire de master",
    readLetter: "Lire la lettre complète"
  },
  skills: {
    title: "Compétences et langues",
    languagesTitle: "Langues",
    languages: [
      { name: "Catalan", level: "C2 certifié" },
      { name: "Espagnol", level: "Langue maternelle" },
      { name: "Anglais", level: "C2 certifié" },
      { name: "Français", level: "C1 certifié" }
    ],
    technicalTitle: "Outils techniques",
    technical: [
      { name: "Microsoft Office", level: "Expert" },
      { name: "Adobe Illustrator", level: "Avancé" },
      { name: "RStudio et Stata", level: "Avancé" },
      { name: "Adobe Photoshop", level: "Avancé" },
      { name: "SIG / QGIS", level: "Intermédiaire" }
    ],
    competenciesTitle: "Compétences clés",
    competencies: [
      "Évaluation d’impact (EIA/SIA)",
      "Évaluation des politiques publiques (CBA, MCA, MCCBA)",
      "Concertation des parties prenantes",
      "Recherche qualitative",
      "Recherche quantitative",
      "Conseil ESG",
      "Analyse de données"
    ],
    otherTitle: "Autres",
    other: ["Membre de l’ISEP", "Permis de conduire"]
  },
  education: {
    title: "Parcours universitaire",
    finalGrade: (grade) => `Note finale : ${grade}`,
    dissertation: "Mémoire :",
    supervisor: "Direction :",
    seeProject: "Voir le projet",
    selectedCourses: "Cours sélectionnés",
    exchange: "Échange",
    exchangeName: "Semestre d’échange Erasmus",
    showMore: "Détails",
    showLess: "Moins",
    mscFocus: "Formation en évaluation d’impact, évaluation des politiques publiques, revitalisation des quartiers et démarches de living lab.",
    courses: {
      impactAssessment: "Comment les urbanistes utilisent les études d’impact et d’évaluation pour faire face à la complexité et à l’incertitude. Le cours couvre l’évaluation des impacts sociaux et environnementaux, l’analyse coûts-bénéfices sociétale (CBA), l’analyse multicritère (MCA) et la méthode mixte MCCBA, appliquées aux politiques d’infrastructures, de logement, d’énergie et d’adaptation au changement climatique, ainsi que l’évaluation ex post de plans réalisés.",
      livingLabCourse: "Projet d’équipe pour un véritable client municipal. Données socio-spatiales, documents stratégiques, réunions avec le client et les parties prenantes et exploration du site nourrissent un avis stratégique porteur d’une vision pour un lieu plus durable. Évalué sur l’avis de l’équipe, une présentation et un essai réflexif individuel.",
      revitalisingNeighbourhoods: "Les politiques de renouvellement urbain et leurs effets sur les habitants. Le cours examine quelles interventions aident à revitaliser les quartiers, comment acteurs publics, privés et associatifs coopèrent, et comment la qualité de vie, le bien-être et la gentrification servent à analyser l’évolution des quartiers, en comparant la pratique néerlandaise à celle d’autres pays.",
      reinventingPlanning: "Comment le développement durable fait passer la planification environnementale d’une réglementation réactive à des approches plus proactives et intégrées. Le cours couvre les stratégies de gouvernance pour l’aménagement urbain, la nature et la biodiversité, le changement climatique, la pollution de l’air et l’énergie, et la manière de choisir entre elles selon les enjeux et le contexte.",
      statistics: "Choisir, appliquer et interpréter des statistiques descriptives et inférentielles : niveaux de mesure, échantillonnage spatial, mesures de tendance centrale et de dispersion, tests z, tests t et leurs alternatives non paramétriques, et gestion des données de recherche. Réalisé avec R.",
      researchMethods: "L’ensemble du cycle de la recherche quantitative : concevoir une étude, collecter, gérer et analyser des données, puis présenter et discuter les résultats de manière académique, à travers des travaux individuels et collectifs.",
      urbanismPlanning: "L’histoire et l’évolution des villes, des premiers établissements humains au monde urbain contemporain, et les origines de l’aménagement du territoire comme discipline.",
      peoplePlaceCulture: "Géographie culturelle : glocalisation, développement communautaire dans un monde globalisé et géographies quotidiennes de l’exclusion. Comprend un projet de recherche collectif sur un cas géographique controversé.",
      legalFoundations: "Les fondements juridiques de la société globale contemporaine, à la croisée du droit international et des relations internationales. Le cours aborde la gouvernance mondiale, les sources du droit international, la diplomatie, les acteurs étatiques et non étatiques, le territoire et le droit de la mer, ainsi que les régimes internationaux de paix et de sécurité, de droits humains, de développement durable et d’environnement.",
      geography: "Le changement global et son influence sur des enjeux environnementaux comme la déforestation, le changement climatique, l’appauvrissement de la couche d’ozone et la santé des océans. Le cours explore différentes manières de représenter le monde et des regards géographiques sur les paysages, la conservation, la gestion du territoire et la durabilité, ainsi que la façon dont la mondialisation et les nouvelles technologies façonnent notre rapport à l’environnement.",
      dataAnalysis: "Introduction à la statistique descriptive : collecter, organiser et analyser des données sur l’environnement économique, politique et social avec STATA. Le cours couvre l’analyse univariée et bivariée, la corrélation, les séries temporelles et les mesures d’inégalité, avec un projet d’équipe sur des données collectées par les étudiants eux-mêmes.",
      economics: "Les cadres de base de l’analyse économique (offre et demande, imperfections du marché, croissance économique et cycles conjoncturels) pour comprendre le commerce et la finance mondiaux. Le cours explique pourquoi les pays échangent, le rôle de la monnaie, les taux de change, les marchés financiers internationaux et l’évolution des inégalités mondiales.",
      environmentalLaw: "Les principaux concepts et principes du droit international de l’environnement, son émergence et son évolution, et le rôle des cours et tribunaux internationaux. Le cours couvre les régimes juridiques dans des domaines comme le climat, la biodiversité et l’eau, et les liens entre ce droit et le commerce, l’investissement et les droits humains.",
      metropole: "La durabilité dans la métropole transfrontalière du Grand Genève, étudiée à travers ses ressources et en partie sous forme d’atelier de terrain. Le cours aborde la gestion du sol, les infrastructures, la mobilité et la protection de l’environnement, ainsi que la gouvernance et les réseaux d’acteurs qui sous-tendent le développement urbain."
    }
  },
  experience: {
    title: "Expérience professionnelle et bénévole",
    items: {
      secretary: {
        title: "Secrétaire",
        company: "Master Network Committee FSS",
        type: "Membre du comité exécutif",
        location: "Université de Groningue",
        points: [
          "Gestion et coordination de projets au sein d’un réseau étudiant regroupant plusieurs masters.",
          "Communication, préparation des ordres du jour et relations avec les différents programmes."
        ]
      },
      hospitality: {
        title: "Hôtellerie-restauration",
        type: "Divers postes, à temps partiel et à temps plein",
        location: "Pays-Bas, Espagne, Royaume-Uni",
        points: ["Service client, travail d’équipe et gestion de plusieurs tâches à la fois dans des environnements au rythme soutenu."]
      },
      translator: {
        title: "Traductrice anglais",
        company: "Volontaires des Nations Unies",
        type: "Bénévolat",
        location: "Bureau régional pour l’Europe et l’Asie centrale",
        points: [
          "Traduction vers l’anglais pour le bureau régional des Volontaires des Nations Unies, en appui à la communication interculturelle et à la préparation de documents dans un contexte international et multilatéral.",
          "Maîtrise avancée de la langue et souci du détail sur des contenus interculturels."
        ]
      }
    }
  },
  projects: {
    title: "Recherche et travaux universitaires",
    dissertations: "Mémoires",
    academicProjects: "Projets universitaires",
    conferences: "Conférences",
    readDocument: "Lire le document",
    openInNewTab: "Ouvrir dans un nouvel onglet",
    methodsLabel: "Méthodes et outils",
    items: {
      mscDissertation: {
        label: "Mémoire de master",
        context: "Recherche individuelle",
        summary: "Étude du réseau des marchés municipaux de Barcelone en tant qu’infrastructure sociale au service du capital social des quartiers, combinant observation non participante, entretiens semi-directifs et un groupe de discussion participatif avec des habitants et des professionnels des marchés. Les résultats examinent comment la familiarité, les interactions routinières et l’ancrage local contribuent à la cohésion sociale, et proposent des stratégies de revitalisation fondées sur le placemaking et le développement communautaire.",
        methods: ["Entretiens semi-directifs", "Observation non participante", "Groupe de discussion participatif", "Placemaking"]
      },
      preMscDissertation: {
        label: "Mémoire de pré-master",
        context: "Recherche individuelle",
        summary: "Plan spatial issu d’une démarche de recherche par le projet pour atténuer la pollution sonore liée au surtourisme au Turó de la Rovira, à Barcelone, en conciliant le bien-être des habitants et la préservation de l’attrait touristique du site. S’appuyant sur les cadres du paysage sonore et sur des études de cas internationales, le projet combine écrans acoustiques, aménagement paysager stratégique et modification des points d’accès comme stratégies spatiales complémentaires.",
        methods: ["Recherche par le projet", "Cartographie ArcGIS", "Cartographie sonore", "Analyse d’études de cas"]
      },
      bscDissertation: {
        label: "Mémoire de licence",
        context: "Recherche individuelle",
        summary: "Analyse des cadres de gouvernance multiniveau de l’eau entre la Suisse et la France, évaluant comment les structures institutionnelles et les dynamiques entre acteurs façonnent la coopération transfrontalière au regard de l’ODD 6.5. Le mémoire formule des recommandations concrètes pour une gestion durable et transfrontalière des ressources.",
        methods: ["Analyse de la gouvernance multiniveau", "Analyse des parties prenantes", "Recommandations stratégiques"]
      },
      livingLab: {
        label: "Projet Living Lab pour un client",
        context: "Projet de groupe, 4 étudiants · Responsable des événements",
        summary: "Guide pour un véritable client : la Tuinderij De Heerd, un nouveau jardin régénératif en autocueillette installé sur un wierde historique (une ancienne butte d’habitat) à Appingedam. Fonctionnant comme un cabinet de conseil de quatre personnes, l’équipe a analysé le site, son patrimoine et la communauté locale pour construire une identité de marque autour du slogan « Terug naar onze roots ». Le guide propose une stratégie d’engagement communautaire, un plan pour les réseaux sociaux avec des modèles et un programme chiffré d’événements au jardin. En tant que responsable des événements, j’ai rédigé le programme d’événements, piloté la stratégie de communication papier (flyers, brochures et calendrier de distribution locale) et contribué à la rédaction d’autres sections.",
        methods: ["Analyse SWOT", "Prisme d’identité de marque", "Analyse démographique", "Stratégie d’engagement communautaire", "Planification et budgétisation d’événements"]
      },
      sneek: {
        label: "Conseil en politiques publiques",
        context: "Projet de groupe, 4 étudiants",
        summary: "Recommandations pour réduire la circulation automobile dans le centre-ville de Sneek afin d’améliorer la qualité de vie. Le groupe a comparé trois options (régulation par zones et créneaux horaires, déviation du trafic et parcs relais) au moyen d’une analyse multicritère assortie d’une analyse de sensibilité, et a sondé l’opinion publique par une enquête Maptionnaire. Le dossier comprend aussi un plan de concertation des parties prenantes, une matrice d’évaluation des impacts et un plan de gestion. La déviation du trafic s’est révélée l’option la plus favorable.",
        methods: ["Analyse multicritère (MCA)", "Analyse de sensibilité", "Enquête Maptionnaire", "Plan de concertation", "Matrice d’évaluation des impacts"]
      },
      placemaking: {
        label: "Proposition de placemaking",
        context: "Projet individuel",
        summary: "Proposition visant à transformer le sous-sol vacant du marché d’Hostafrancs, à Barcelone, en espace communautaire polyvalent. Fondée sur les théories du placemaking, de l’attachement au lieu et de l’art participatif, elle prévoit une démarche portée par les habitants avec les pouvoirs publics municipaux, les commerçants du marché, les riverains et les publics vulnérables, à travers l’art participatif et des ateliers de co-création. Elle comprend des études de cas d’espaces communautaires réaménagés, un plan de concertation et une stratégie d’extension à d’autres marchés.",
        methods: ["Placemaking", "Art participatif", "Ateliers de co-création", "Plan de concertation", "Analyse d’études de cas"]
      },
      alpineBiodiversity: {
        label: "Plan stratégique",
        context: "Projet de groupe, 5 étudiants",
        summary: "Plan stratégique pour enrayer la perte de biodiversité dans les Alpes en dotant la Convention alpine d’un pouvoir exécutif accru grâce à une collaboration avec l’Union européenne, avec pour objectif un traité environnemental contraignant pour tous les pays alpins. La stratégie de gouvernance multiniveau en cinq étapes couvre l’identification du problème, la répartition des responsabilités, les instruments contraignants et les incitations, la mise en œuvre et l’évaluation.",
        methods: ["Gouvernance multiniveau", "Analyse des parties prenantes", "Conception de politiques publiques", "Évaluation des politiques publiques"]
      }
    },
    figures: {
      finalDesignMap: {
        alt: "Carte ArcGIS du Turó de la Rovira montrant les écrans acoustiques et la végétation proposés entre la zone touristique et le quartier résidentiel",
        caption: "Plan d’aménagement final : écrans acoustiques et végétation entre le site touristique et le quartier résidentiel. ArcGIS, échelle 1:1170."
      },
      accessPointsMap: {
        alt: "Carte ArcGIS des itinéraires d’accès ouverts et fermés, des points d’accès et des arrêts de bus autour du Turó de la Rovira",
        caption: "Plan des points d’accès : itinéraires ouverts et fermés vers le site touristique. ArcGIS, échelle 1:4679."
      },
      soundmaps: {
        alt: "Deux cartes sonores du site sur image satellite, enregistrées les 11 et 16 avril 2024 et colorées selon le niveau de bruit en décibels",
        caption: "Cartes sonores issues d’enregistrements de terrain des 11 et 16 avril 2024, niveau de bruit en dB. Application Noise Capture."
      },
      trifoldOutside: {
        alt: "Extérieur d’un dépliant vert en trois volets pour la Tuinderij De Heerd avec le logo du jardin, les informations d’accès et un plan du site numéroté dessiné à la main ; le numéro de téléphone est flouté",
        caption: "Dépliant trois volets, extérieur : présentation, coordonnées et plan illustré du site. Ma conception."
      },
      trifoldInside: {
        alt: "Intérieur du dépliant avec des photos du jardin et un texte en néerlandais sur le jardin, le bénévolat et son histoire",
        caption: "Dépliant trois volets, intérieur : présentation du jardin, comment y participer et son histoire. Ma conception."
      }
    }
  },
  contact: {
    title: "Travaillons ensemble",
    text: "Je recherche un premier poste en urbanisme, en impact social ou en conseil en durabilité. N’hésitez pas à me contacter pour toute collaboration ou opportunité.",
    copyEmail: "Copier l’e-mail",
    copied: "Copié",
    copyPrompt: "Copiez mon adresse e-mail :"
  }
};

export default frenchSpacing(fr);
