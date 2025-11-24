import type { PortfolioData } from "../types/portfolio";
export const portfolioData: PortfolioData = {
  picture: 'images/pp.png',
  name: "Baye issa DIENG",
  title: ["Développeur Web Full Stack | Spécialiste React & Node.js", "Support Technique"],
  bio: "Passionné par la création d'applications web & mobile performantes et élégantes. Fort de 3 ans d'expérience, je me spécialise dans les solutions basées sur le modern JavaScript, privilégiant l'expérience utilisateur et la qualité du code. J'aime résoudre des problèmes complexes et transformer les idées en produits fonctionnels.",

  skills: [
    { name: "React / React Native", level: "Avancé", icon: '' },
    { name: "Node.js / Express", level: "Avancé", icon: '' },
    { name: "TypeScript / flutter", level: "Intermédiaire", icon: '' },
    { name: "Tailwind CSS / Bootstrap", level: "Expert", icon: '' },
    { name: "Bases de données (SQL/NoSQL)", level: "Intermédiaire", icon: '' },
    { name: "Docker & CI/CD", level: "Notions", icon: '' },
    { name: " Maintenance Informatique", level: "Intermédiaire", icon: '' },
    { name: "Administration Systèmes", level: "Notions", icon: '' },
    { name: "Gestion de Projet (Agile)", level: "Avancé", icon: '' },
  ],

  projects: [
    {
      title: "Plateforme de Gestion de Maternité : HospiCare",
      description:
        "HospiCare est un Système d'Information Hospitalier (SIH) complet, spécifiquement conçu pour l'optimisation et la traçabilité des processus critiques au sein d'un service de maternité. Il centralise l'intégralité du cycle de gestion : le parcours patient, les ressources humaines (paie incluse), la logistique médicale, et les stocks pharmaceutiques. Ce projet démontre une maîtrise de la gestion de données sensibles et de la modélisation de flux métier complexes.",
      tags: ["React", "Node.js", "Mariadb", "Tailwind CSS", "TanStack Query", "Express"],
      image: 'images/hospicare.png',
      link: "https://github.com/baye98/gestionHopital",
    },
    {
      title: "Plateforme de Gestion de Restaurant (Back-Office Frontend) : Emenu",
      description:
        "Conception et développement du Back-Office d'une plateforme de gestion de restaurant, entièrement réalisé en Front-End (React). Ce projet se concentre sur la création d'une interface utilisateur performante et ergonomique pour l'administration interne. Il gère le CRUD (Création, Lecture, Mise à jour, Suppression) des plats, la gestion des employés, et le suivi opérationnel des tables et des capacités d'accueil.",
      tags: ["React", "CSS brute", "TanStack Query"],
      image: 'images/emenu.jpg',
      link: "#",
    },
    {
      title: "Plateforme de Gestion de Rendez-vous & Back-Office : Salon de Coiffure",
      description:
        "Conception et développement d'une solution full-stack pour un salon de coiffure, comprenant une interface Front-Office de prise de rendez-vous client et un Back-Office d'administration complet. Le système gère l'authentification des utilisateurs, la réservation de créneaux en temps réel auprès d'employés spécifiques, et assure l'administration complète des ressources (employés, services, bookings) via des opérations de CRUD.",
      tags: ["React", "Node.js", "Mariadb", "CSS brute", "Express"],
      image: 'images/pp.png',
      link: "https://github.com/baye98/gina",
    },
    {
      title: "Application de Gestion de Tontine Communautaire : Condaane",
      description:
        "Conception et développement d'une application mobile cross-platform (via React Native) dédiée à la gestion des cercles de financement collaboratif (Tontines). Ce système sécurisé automatise l'intégralité du cycle de vie d'une Tontine, de l'onboarding des administrateurs à la gestion des contributions, des tirages au sort mensuels et de la traçabilité financière. L'application est architecturée sur une pile MERN (Mongo/Express/React Native/Node) optimisée pour la fiabilité transactionnelle.",
      tags: ["React Native", "MongoDB", "Node.js", "Express"],
      image: 'images/condaane.png',
      link: "https://github.com/baye98",
    },
    {
      title: "Application de gestion d'Ecole : AfriSchool",
      description:
        "Conception et développement d'une application mobile cross-platform (via React Native) agissant comme l'interface Front-End complète d'un Système d'Information pour la gestion d'une école. Ce projet met en valeur la gestion des multiples profils utilisateurs (Parents, Professeurs, Administration) et la complexité des flux de données sensibles (notes, absences, paiements).",
      tags: ["React Native"],
      image: 'images/afrischool.png',
      link: "https://github.com/baye98",
    },
    {
      title: "Support Technique",
      description:
        "Professionnel du support avec un excellent sens du service, capable de résoudre rapidement les problèmes tout en rassurant l’utilisateur. Analyse des incidents, accompagnement personnalisé, gestion des priorités et communication claire. Mon objectif : offrir une expérience utilisateur fluide, réduire les interruptions de travail et améliorer continuellement les processus de support.",
      tags: ["Support IT", "Communication", "Service Client"],
      image: "images/param.png",
      link: "https://github.com/baye98",
    }



  ],

  contact: {
    email: "bayeissadieng@gmail.com",
    phone: "+221 78 014 41 55",
    linkedinUrl: "https://www.linkedin.com/in/issabaye",
    githubUrl: "https://github.com/baye98",
  },
};
