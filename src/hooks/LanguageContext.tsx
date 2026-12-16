import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Language = "fr" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
  isEnglish: boolean;
}

// ─── Translations ─────────────────────────────────────────────────────────────

const frTranslations = {
  nav: {
    home: "Accueil",
    about: "À propos",
    experiences: "Expériences",
    projects: "Projets",
    contact: "Contact",
  },
  home: {
    greeting: "Bonjour, je suis",
    eyebrow: "Développeur fullstack",
    title: "Andry",
    description:
      "Ingénieur en Informatique de Gestion, spécialisé en Génie Logiciel et Intelligence Artificielle, je conçois des applications web solides avec React, Laravel et Symfony. Mon travail relie interfaces claires, APIs fiables et bases de données bien structurées pour répondre aux besoins réels des entreprises.",
    stack: "Stack principale",
    approach: "Approche",
    approachValue: "Front, back et gestion projet",
    domains: "Domaines",
    domainsValue: "Web, APIs et bases de données",
    tech: "Laravel · Symfony · React",
    viewProjects: "Voir mes projets",
    contact: "Contactez-moi",
  },
  skills: {
    title: "Compétences",
    description: "Les technologies que j’utilise pour concevoir, développer et déployer des applications web modernes.",
    html: {
      name: "HTML",
      description: "Langage de base du web pour structurer le contenu des pages (titres, paragraphes, images, liens)."
    },
    css: {
      name: "CSS",
      description: "Langage de style pour mettre en forme les pages et rendre les interfaces responsive et animées."
    },
    javascript: {
      name: "JavaScript",
      description: "Langage de programmation qui rend les interfaces interactives et dynamiques côté client et serveur."
    },
    react: {
      name: "React",
      description: "Bibliothèque JavaScript pour créer des interfaces modernes basées sur des composants réutilisables."
    },
    nodejs: {
      name: "Node.js",
      description: "Environnement d’exécution JavaScript côté serveur pour construire des APIs rapides et scalables."
    },
    tailwind: {
      name: "Tailwind CSS",
      description: "Framework CSS utilitaire pour construire rapidement des interfaces modernes directement dans le HTML."
    },
    typescript: {
      name: "TypeScript",
      description: "Surcouche de JavaScript avec typage statique pour plus de fiabilité et de maintenabilité."
    },
    php: {
      name: "PHP",
      description: "Langage backend populaire pour développer des applications web et des APIs."
    },
    laravel: {
      name: "Laravel",
      description: "Framework PHP élégant pour créer des applications web rapidement avec une architecture claire."
    },
    symfony: {
      name: "Symfony",
      description: "Framework PHP robuste et modulaire, idéal pour les projets complexes et bien structurés."
    },
    python: {
      name: "Python",
      description: "Langage polyvalent utilisé en backend, automatisation, data science et machine learning."
    },
    docker: {
      name: "Docker",
      description: "Outil de conteneurisation pour standardiser les environnements et simplifier le déploiement."
    }
  },
  about: {
    title: "À propos",
    description:
      "Mon profil rassemble développement web, gestion de projets numériques et curiosité pour l'intelligence artificielle. J'aime transformer des besoins concrets en parcours simples, cohérents et maintenables.",
    frontend: "Développeur Frontend",
    frontendDesc: "Je construis des interfaces lisibles, réactives et faciles à parcourir.",
    backend: "Développeur Backend",
    backendDesc: "Je conçois des APIs robustes et des bases de données adaptées aux usages métier.",
    uiux: "Passionné par l'UI/UX",
    uiuxDesc:
      "Je cherche l'équilibre entre esthétique, clarté et efficacité pour l'utilisateur.",
  },
  experiences: {
    title: "Expériences",
    description: "Une progression construite entre stages, missions en entreprise et projets freelance, avec un fil conducteur : livrer des outils web utiles, structurés et faciles à faire évoluer.",
    basan: "Basan",
    basanPeriod: "Juillet 2026 - Aujourd'hui",
    basanTask1: "Améliorer la productivité du service juridique.",
    basanTask2: "Réduire les traitements manuels.",
    basanTask3: "Faciliter la collaboration entre les différents intervenants et garantir une meilleure traçabilité et sécurisation des engagements contractuels.",
    internDeveloper: "Développeur Applicatif Stagiaire",
    bfm: "Banque Foibe Madagascar",
    bfmPeriod: "Février 2026 - Avril 2026",
    bfmTask1: "Export de données du format Excel vers l'application.",
    bfmTask2: "Mise en place de FastAPI pour l'application.",
    bfmTask3: "Calcul des scores de conformité.",
    webDeveloper: "Développeur Web",
    upskill: "Upskill",
    upskillPeriod: "15 Juin 2023 - Septembre 2025",
    upskillTask1: "Recadrage des photos des utilisateurs du site (Formateurs, Apprenants, etc.).",
    upskillTask2: "Mise en place du filtrage des projets de formation.",
    upskillTask3: "Gestion des événements du calendrier de l'application.",
    upskillTask4: "Synchronisation des événements avec Google Agenda.",
    chinaEmbassy: "Ambassade de Chine",
    chinaEmbassyPeriod: "Janvier 2023 - Septembre 2023",
    chinaTask1:
      "Création de pages web mettant en valeur les richesses culturelles de la Chine et de Madagascar.",
    chinaTask2: "Mise en place d'un back-office pour organiser et gérer les événements.",
    internWeb: "Développeur Web Stagiaire",
    dpe: "DPE",
    dpePeriod: "Octobre 2022 - Décembre 2022",
    dpeTask1: "Migration des données Excel vers une base de données relationnelle (MySql).",
    dpeTask2: "Création d'une interface de consultation et de recherche de données.",
    thinkNat: "ThinkNat",
    thinkNatPeriod: "Mars 2022 - Septembre 2022",
    thinkNatTask1: "Mise en valeur des produits artisanaux et locaux sur le site.",
    thinkNatTask2: "Mise en place d'un back-office pour organiser et gérer les produits.",
    siteManager: "Responsable de Site",
    moneyMaker: "Money Maker",
    moneyMakerPeriod: "Février 2010 - Janvier 2021",
    moneyMakerTask1:
      "Gestion des recettes journalières des machines à sous et des ressources humaines.",
    moneyMakerTask2: "Supervision du personnel.",
    webDeveloper2: "Développeur Web Confirmé",
  },
  projects: {
    title: "Projets",
    description: "Une sélection de projets web couvrant conception d'interfaces, développement backend, intégration d'APIs et logique applicative.",
    viewProject: "Voir le projet",
    portfolio: "Portfolio Interactif",
    portfolioDesc:
      "Portfolio conçu en React, TypeScript et DaisyUI pour présenter mon profil, mes expériences et mes réalisations.",
    thinkNatWeb: "Site Web ThinkNat",
    thinkNatDesc:
      "Site vitrine promouvant des produits artisanaux et locaux, avec une interface d'administration dédiée.",
    chinaWeb: "Ambassade de Chine",
    chinaDesc:
      "Site web et back-office pour organiser les contenus culturels, touristiques et événementiels.",
    formafusionAgenda: "Agenda Formafusion",
    formafusionAgendaDesc:
      "Développement front-end, back-end et maintenance d'un module d'agenda pour une plateforme de gestion de formations.",
    formafusionLieu: "Lieu & Salle Formafusion",
    formafusionLieuDesc:
      "Module de gestion des lieux et des salles conçu pour simplifier l'organisation des sessions de formation.",
    formafusionCatalogue: "Catalogue Formafusion",
    formafusionCatalogueDesc:
      "Catalogue de formations avec des fonctionnalit��s de gestion et de consultation adaptées aux centres de formation.",
    pokedex: "Pokédex",
    pokedexDesc:
      "Application fullstack avec filtres, tri, pagination, détails animés et interface responsive.",
    battleship: "Mini Jeu de Combat Naval",
    battleshipDesc:
      "Jeu React joueur contre IA avec placement de navires, tirs alternés et logique de victoire.",
    landingpage: "Site web Professionnel",
    landingpageDesc:
      "Conception d'un site web permettant de mettre en avant les produits, les valeurs et l'histoire de l'entreprise.",
    appDigitalContract: "App Digital Contract",
    appDigitalContractDesc:
      "Une plateforme web destinée à centraliser, automatiser et sécuriser la gestion du cycle de vie des contrats au sein d’une organisation.",
  },
  contact: {
    title: "Contact",
    description:
      "Un projet, une opportunité ou simplement envie d'échanger ? Écrivez-moi et je vous répondrai rapidement.",
    emailLabel: "Email",
    email: "rktsoandry@gmail.com",
    locationLabel: "Localisation",
    location: "Antananarivo, Madagascar",
    availabilityLabel: "Disponibilité",
    availability: "Ouvert aux nouvelles opportunités",
    nameLabel: "Nom",
    namePlaceholder: "Votre nom",
    emailFieldLabel: "Email",
    emailPlaceholder: "vous@exemple.com",
    messageLabel: "Message",
    messagePlaceholder: "Parlez-moi de votre projet…",
    send: "Envoyer le message",
    nameError: "Veuillez indiquer votre nom.",
    emailError: "Veuillez saisir une adresse email valide.",
    messageError: "Votre message doit contenir au moins 10 caractères.",
    success: "Merci ! Votre logiciel de messagerie va s'ouvrir pour finaliser l'envoi.",
  },
  footer: {
    copyright: "Tous droits réservés",
    followMe: "Suivez-moi",
  },
  common: {
    backToTop: "Retour en haut",
  },
};

const enTranslations = {
  nav: {
    home: "Home",
    about: "About",
    experiences: "Experiences",
    projects: "Projects",
    contact: "Contact",
  },
  home: {
    greeting: "Hello, I am",
    eyebrow: "Fullstack Developer",
    title: "Andry",
    description:
      "Management IT Engineer specialized in Software Engineering and Artificial Intelligence, I design solid web applications with React, Laravel and Symfony. My work bridges clear interfaces, reliable APIs and well-structured databases to address real business needs.",
    stack: "Main stack",
    approach: "Approach",
    approachValue: "Front, back and project management",
    domains: "Domains",
    domainsValue: "Web, APIs and databases",
    tech: "Laravel · Symfony · React",
    viewProjects: "View my projects",
    contact: "Contact me",
  },
  skills: {
    title: "Skills",
    description: "The technologies I use to design, build and deploy modern web applications.",
    html: {
      name: "HTML",
      description: "Basic web language for structuring page content (headings, paragraphs, images, links)."
    },
    css: {
      name: "CSS",
      description: "Style language for shaping pages and making interfaces responsive and animated."
    },
    javascript: {
      name: "JavaScript",
      description: "Programming language that makes interfaces interactive and dynamic on client and server."
    },
    react: {
      name: "React",
      description: "JavaScript library for building modern interfaces based on reusable components."
    },
    nodejs: {
      name: "Node.js",
      description: "JavaScript runtime on the server side for building fast and scalable APIs."
    },
    tailwind: {
      name: "Tailwind CSS",
      description: "Utility-first CSS framework to build modern interfaces directly in HTML quickly."
    },
    typescript: {
      name: "TypeScript",
      description: "JavaScript superset with static typing for more reliability and maintainability."
    },
    php: {
      name: "PHP",
      description: "Popular backend language for developing web applications and APIs."
    },
    laravel: {
      name: "Laravel",
      description: "Elegant PHP framework to create web applications quickly with a clear architecture."
    },
    symfony: {
      name: "Symfony",
      description: "Robust and modular PHP framework, ideal for complex and well-structured projects."
    },
    python: {
      name: "Python",
      description: "Versatile language used in backend, automation, data science and machine learning."
    },
    docker: {
      name: "Docker",
      description: "Containerization tool to standardize environments and simplify deployment."
    }
  },
  about: {
    title: "About",
    description:
      "My profile combines web development, digital project management and a curiosity for artificial intelligence. I enjoy turning concrete needs into simple, consistent and maintainable solutions.",
    frontend: "Frontend Developer",
    frontendDesc: "I build readable, responsive and easy-to-navigate interfaces.",
    backend: "Backend Developer",
    backendDesc: "I design robust APIs and databases suited to business use cases.",
    uiux: "Passionate about UI/UX",
    uiuxDesc:
      "I seek the balance between aesthetics, clarity and efficiency for the user.",
  },
  experiences: {
    title: "Experiences",
    description: "A progression built between internships, company missions and freelance projects, with a common thread: delivering useful, structured and easy-to-develop web tools.",
    basan: "Basan",
    basanPeriod: "July 2026 - Present",
    basanTask1: "Improve the productivity of the legal department.",
    basanTask2: "Reduce manual processing.",
    basanTask3: "Facilitate collaboration between stakeholders and ensure better traceability and security of contractual commitments.",
    internDeveloper: "Application Developer Intern",
    bfm: "Banque Foibe Madagascar",
    bfmPeriod: "February 2026 - April 2026",
    bfmTask1: "Export data from Excel format to the application.",
    bfmTask2: "FastAPI implementation for the application.",
    bfmTask3: "Calculation of compliance scores.",
    webDeveloper: "Web Developer",
    upskill: "Upskill",
    upskillPeriod: "June 15, 2023 - September 2025",
    upskillTask1: "Framing of photos of site users (Trainers, Learners, etc.).",
    upskillTask2: "Implementation of training project filtering.",
    upskillTask3: "Management of application calendar events.",
    upskillTask4: "Synchronization of events with Google Calendar.",
    chinaEmbassy: "China Embassy",
    chinaEmbassyPeriod: "January 2023 - September 2023",
    chinaTask1:
      "Creation of web pages highlighting the cultural wealth of China and Madagascar.",
    chinaTask2: "Implementation of a back-office to organize and manage events.",
    internWeb: "Web Developer Intern",
    dpe: "DPE",
    dpePeriod: "October 2022 - December 2022",
    dpeTask1: "Migration of Excel data to relational database (MySql).",
    dpeTask2: "Creation of a data consultation and search interface.",
    thinkNat: "ThinkNat",
    thinkNatPeriod: "March 2022 - September 2022",
    thinkNatTask1: "Promoting artisanal and local products on the website.",
    thinkNatTask2: "Implementation of a back-office to organize and manage products.",
    siteManager: "Site Manager",
    moneyMaker: "Money Maker",
    moneyMakerPeriod: "February 2010 - January 2021",
    moneyMakerTask1:
      "Management of daily receipts from slot machines and human resources.",
    moneyMakerTask2: "Personnel supervision.",
    webDeveloper2: "Experienced Web Developer",
  },
  projects: {
    title: "Projects",
    description: "A selection of web projects covering interface design, backend development, API integration and application logic.",
    viewProject: "View Project",
    portfolio: "Interactive Portfolio",
    portfolioDesc:
      "Portfolio designed in React, TypeScript and DaisyUI to showcase my profile, experiences and achievements.",
    thinkNatWeb: "ThinkNat Website",
    thinkNatDesc:
      "Showcase website promoting artisanal and local products, with a dedicated administration interface.",
    chinaWeb: "China Embassy",
    chinaDesc:
      "Website and back-office to organize cultural, tourist and event content.",
    formafusionAgenda: "Formafusion Agenda",
    formafusionAgendaDesc:
      "Front-end, back-end development and maintenance of an agenda module for a training management platform.",
    formafusionLieu: "Formafusion Venue & Room",
    formafusionLieuDesc:
      "Venue and room management module designed to simplify the organization of training sessions.",
    formafusionCatalogue: "Formafusion Catalog",
    formafusionCatalogueDesc:
      "Training catalog with management and consultation features tailored for training centers.",
    pokedex: "Pokedex",
    pokedexDesc:
      "Fullstack application with filters, sorting, pagination, animated details and responsive interface.",
    battleship: "Mini Naval Combat Game",
    battleshipDesc:
      "React game player vs AI with ship placement, alternating shots and victory logic.",
    landingpage: "Professional Website",
    landingpageDesc:
      "Design of a website to showcase the company's products, values and history.",
    appDigitalContract: "App Digital Contract",
    appDigitalContractDesc:
      "A web platform designed to centralize, automate, and secure the management of the contract lifecycle within an organization.",
  },
  contact: {
    title: "Contact",
    description:
      "A project, an opportunity or just want to chat? Send me a message and I'll get back to you quickly.",
    emailLabel: "Email",
    email: "rktsoandry@gmail.com",
    locationLabel: "Location",
    location: "Antananarivo, Madagascar",
    availabilityLabel: "Availability",
    availability: "Open to new opportunities",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailFieldLabel: "Email",
    emailPlaceholder: "you@example.com",
    messageLabel: "Message",
    messagePlaceholder: "Tell me about your project…",
    send: "Send message",
    nameError: "Please enter your name.",
    emailError: "Please enter a valid email address.",
    messageError: "Your message must be at least 10 characters.",
    success: "Thank you! Your email client will open to finish sending.",
  },
  footer: {
    copyright: "All rights reserved",
    followMe: "Follow me",
  },
  common: {
    backToTop: "Back to top",
  },
};
// ─── Translation map ──────────────────────────────────────────────────────────

const translations: Record<Language, typeof frTranslations> = {
  fr: frTranslations,
  en: enTranslations,
};

// ─── Helper: résolution de clé pointée ───────────────────────────────────────

function getTranslation(obj: Record<string, any>, path: string): string {
  const keys = path.split(".");
  let value: any = obj;

  for (const key of keys) {
    value = value?.[key];
  }

  return typeof value === "string" ? value : path;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const LanguageContext = createContext<LanguageContextType | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language") as Language | null;
    if (saved === "fr" || saved === "en") return saved;
    const systemLang = navigator.language.toLowerCase();
    return systemLang.startsWith("fr") ? "fr" : "en";
  });

  useEffect(() => {
    document.documentElement.setAttribute("lang", language);
    localStorage.setItem("language", language);
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "fr" ? "en" : "fr"));
  }, []);

  const t = useCallback(
    (key: string): string => getTranslation(translations[language], key),
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{ language, toggleLanguage, t, isEnglish: language === "en" }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage doit être utilisé dans un <LanguageProvider>");
  }
  return ctx;
}
