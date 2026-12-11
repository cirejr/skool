export type WebPhaseColor = "blue" | "violet" | "emerald" | "amber"

export type WebDevSession = {
  title: string
}

export type WebDevPhase = {
  number: string
  title: string
  weeks: string
  color: WebPhaseColor
  description: string
  sessions: WebDevSession[]
}

export type WebDevFormationDetail = {
  layout: "web"
  slug: string
  metaTitle: string
  metaDescription: string
  badge: string
  eyebrow: string
  titleLines: [string, string]
  lead: string
  tags: string[]
  approach: {
    eyebrow: string
    title: string
    description: string
    paragraph: string
    outcomesTitle: string
    outcomes: string[]
  }
  programme: {
    eyebrow: string
    title: string
    description: string
  }
  phases: WebDevPhase[]
  finalProject: {
    eyebrow: string
    title: string
    text: string
    skillsLabel: string
    skills: string[]
  }
  practical: {
    eyebrow: string
    title: string
    description: string
    infos: { label: string; value: string }[]
  }
  pricing: {
    label: string
    amount: string
    currencyNote: string
    totalNote: string
    includedTitle: string
    included: string[]
    ctaNote: string
  }
  footer: { title: string; tagline: string; copyright: string }
  summary: {
    order: number
    mark: string
    eyebrow: string
    cardTitle: string
    cardSummary: string
    chips: string[]
  }
}

const phases: WebDevPhase[] = [
  {
    number: "01",
    title: "Comprendre les fondations du Web",
    weeks: "Semaines 1 à 2",
    color: "blue",
    description:
      "Découvrir comment fonctionne le Web et apprendre à structurer une page.",
    sessions: [
      {
        title: "Introduction au Web & HTML",
      },
      {
        title: "HTML : construire des pages",
      },
      {
        title: "CSS : donner du style",
      },
      {
        title: "CSS : mise en page",
      },
    ],
  },
  {
    number: "02",
    title: "Rendre les pages interactives",
    weeks: "Semaines 3 à 5",
    color: "violet",
    description:
      "Découvrir JavaScript et apprendre à manipuler les éléments d'une page.",
    sessions: [
      {
        title: "Les bases de JavaScript",
      },
      {
        title: "Approfondir JavaScript",
      },
      {
        title: "Le DOM",
      },
      {
        title: "Événements et formulaires",
      },
      {
        title: "Asynchrone et échanges de données",
      },
      {
        title: "Mini-projet JavaScript",
      },
    ],
  },
  {
    number: "03",
    title: "Découvrir le développement côté serveur",
    weeks: "Semaines 6 à 8",
    color: "emerald",
    description:
      "Comprendre le rôle du serveur et apprendre à traiter les données avec PHP.",
    sessions: [
      {
        title: "Introduction à PHP",
      },
      {
        title: "PHP : manipuler les données",
      },
      {
        title: "Requêtes HTTP et formulaires",
      },
      {
        title: "Sessions et authentification",
      },
      {
        title: "PHP et organisation d'une application",
      },
      {
        title: "Introduction aux bases de données",
      },
    ],
  },
  {
    number: "04",
    title: "Construire une application complète",
    weeks: "Semaines 9 à 12",
    color: "amber",
    description:
      "Connecter le frontend au backend et construire une application Web fonctionnelle.",
    sessions: [
      {
        title: "PHP et MySQL",
      },
      {
        title: "Construire un CRUD",
      },
      {
        title: "Sécurité et bonnes pratiques",
      },
      {
        title: "Projet final : conception",
      },
      {
        title: "Projet final : développement",
      },
      {
        title: "Finalisation et présentation",
      },
    ],
  },
]

export const webDevDetail: WebDevFormationDetail = {
  layout: "web",
  slug: "developpement-web",
  metaTitle: "Formation Développement Web — De zéro à une application complète",
  metaDescription:
    "Programme de formation Développement Web : HTML, CSS, JavaScript, PHP et MySQL — 12 semaines pour construire une application complète.",
  badge: "Première édition · Inscriptions ouvertes",
  eyebrow: "Formation pratique",
  titleLines: ["Développement Web,", "de zéro à une application complète."],
  lead: "Comprendre les fondamentaux du Web, apprendre à coder sans framework et construire une véritable application de bout en bout.",
  tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  approach: {
    eyebrow: "L'approche",
    title: "Comprendre avant d'utiliser.",
    description:
      "Les frameworks et les outils modernes facilitent le développement. Mais pour bien les utiliser, il faut d'abord comprendre ce qui se passe derrière.",
    paragraph:
      "Pendant cette formation, nous allons repartir des bases et progresser étape par étape. Chaque notion sera expliquée puis mise en pratique à travers des exercices et des projets.",
    outcomesTitle: "À la fin de la formation, vous saurez :",
    outcomes: [
      "Créer des pages Web structurées et responsives.",
      "Rendre une interface interactive avec JavaScript.",
      "Comprendre les échanges entre navigateur et serveur.",
      "Traiter des formulaires et manipuler des données.",
      "Connecter une application à une base de données.",
      "Construire et présenter une application Web complète.",
    ],
  },
  programme: {
    eyebrow: "Le programme",
    title: "12 semaines pour apprendre à construire.",
    description:
      "Un parcours progressif, des premières balises HTML jusqu'à la réalisation d'une application Web complète.",
  },
  phases: phases,
  finalProject: {
    eyebrow: "Mise en pratique",
    title: "Pas seulement apprendre. Construire.",
    text: "Tout au long de la formation, vous mettrez en pratique les notions abordées. Vous terminerez par un projet complet qui mobilisera les technologies étudiées.",
    skillsLabel: "Votre projet final mobilisera :",
    skills: ["HTML & CSS", "JavaScript", "PHP", "MySQL"],
  },
  practical: {
    eyebrow: "Informations pratiques",
    title: "Un format pensé pour apprendre à son rythme.",
    description:
      "Des sessions en direct, des exercices et un accompagnement tout au long du parcours.",
    infos: [
      {
        label: "Format",
        value: "100 % en ligne / à distance",
      },
      {
        label: "Rythme",
        value: "2 séances de 2 heures par semaine",
      },
      {
        label: "Durée",
        value: "12 semaines (3 mois)",
      },
      {
        label: "Début",
        value: "Janvier 2027 — date à confirmer",
      },
      {
        label: "Effectif",
        value: "15 participants maximum",
      },
    ],
  },
  pricing: {
    label: "Investissement",
    amount: "24 900",
    currencyNote: "FCFA / mois",
    totalNote: "Soit 74 700 FCFA pour les 3 mois de formation.",
    includedTitle: "Ce qui est inclus :",
    included: [
      "24 séances de formation en direct",
      "Exercices pratiques",
      "Réalisation d'un projet complet",
      "Accompagnement pendant la formation",
    ],
    ctaNote: "Places limitées à 15 participants.",
  },
  footer: {
    title: "Développement Web",
    tagline: "Apprendre les bases. Comprendre le Web. Construire.",
    copyright: "© 2027 — Tous droits réservés.",
  },
  summary: {
    order: 1,
    mark: "W",
    eyebrow: "Formation pratique · En ligne",
    cardTitle: "Développement Web",
    cardSummary:
      "HTML, CSS, JavaScript, PHP et MySQL : 12 semaines pour comprendre le Web et construire une application complète.",
    chips: ["3 mois", "100 % en ligne", "15 places max."],
  },
}
