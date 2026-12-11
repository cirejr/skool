import type { WebDevFormationDetail } from "./formation-web-dev"
import { webDevDetail } from "./formation-web-dev"

export type { WebDevFormationDetail }

export type FormationModule = {
  duration: string
  title: string
  topics: string[]
}

/** Short presentation used on the public /formations listing page. */
export type FormationSummaryInfo = {
  /** Listing order (ascending). */
  order: number
  mark: string
  eyebrow: string
  cardTitle: string
  cardSummary: string
  chips: string[]
}

/** Standard (Excel-style) marketing layout. */
export type FormationDetail = {
  layout: "standard"
  slug: string
  /** Short mark shown in the top bar (e.g. "X" for Excel). */
  mark: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  /** Two lines of the hero headline. */
  titleLines: [string, string]
  lead: string
  tags: string[]
  stats: { value: string; label: string }[]
  programmeHeading: string
  programmeIntro: string
  modules: FormationModule[]
  outcomes: {
    kicker: string
    title: string
    intro: string
    items: string[]
  }
  method: {
    kicker: string
    title: string
    intro: string
    steps: { value: string; label: string }[]
  }
  cta: { title: string; text: string }
  footerLabel: string
  summary: FormationSummaryInfo
  pricing: {
    heading: string
    intro: string
    infos: { label: string; value: string }[]
    label: string
    amount: string
    currencyNote: string
    totalNote: string
    includedTitle: string
    included: string[]
  }
}

/**
 * Static presentation catalogue, keyed by formation slug (the same slug used
 * by `/register?formation=<slug>`). Add an entry here to publish a detail
 * page at `/formations/details/<slug>` — no backend change needed.
 */
export type FormationDetailEntry = FormationDetail | WebDevFormationDetail

const FORMATION_DETAILS: Record<string, FormationDetailEntry> = {
  "excel-intermediaire": {
    layout: "standard",
    slug: "excel-intermediaire",
    mark: "X",
    metaTitle: "Formation Excel — Perfectionnement pratique",
    metaDescription:
      "Programme de formation Excel — perfectionnement pratique, niveau intermédiaire.",
    eyebrow: "Perfectionnement pratique · Niveau intermédiaire",
    titleLines: ["Maîtrisez Excel.", "Allez plus loin."],
    lead: "Apprenez à exploiter vos données, automatiser vos calculs et construire des outils de gestion adaptés à vos besoins professionnels.",
    tags: ["100 % pratique", "Petits groupes", "Cas professionnels"],
    stats: [
      { value: "24 h", label: "Volume total" },
      { value: "6 semaines", label: "Durée indicative" },
      { value: "12", label: "Séances de 2 heures" },
      { value: "2 / semaine", label: "Rythme conseillé" },
    ],
    programmeHeading: "Un programme progressif",
    programmeIntro:
      "Des fondamentaux consolidés jusqu'à la création d'outils concrets, chaque module vous rapproche d'une utilisation plus autonome d'Excel.",
    modules: [
      {
        duration: "2 heures",
        title: "Consolider les bases",
        topics: [
          "Organisation des classeurs et des feuilles",
          "Formats, tableaux structurés et références",
          "Références relatives, absolues et mixtes",
        ],
      },
      {
        duration: "2 heures",
        title: "Formules et références",
        topics: [
          "Opérations et priorité des calculs",
          "SOMME, MOYENNE, MIN, MAX, NB et NBVAL",
          "Recopie des formules et erreurs courantes",
        ],
      },
      {
        duration: "4 heures",
        title: "Fonctions conditionnelles",
        topics: [
          "SI, ET, OU et conditions imbriquées",
          "SOMME.SI.ENS, NB.SI.ENS et fonctions associées",
          "Calculs selon plusieurs critères",
        ],
      },
      {
        duration: "4 heures",
        title: "Fonctions de recherche",
        topics: [
          "RECHERCHEV et recherche exacte",
          "RECHERCHEX, INDEX et EQUIV",
          "Gestion des résultats introuvables avec SIERREUR",
        ],
      },
      {
        duration: "2 heures",
        title: "Gestion des données",
        topics: [
          "Tri, filtres et suppression des doublons",
          "Validation des données et listes déroulantes",
          "Mise en forme conditionnelle",
        ],
      },
      {
        duration: "4 heures",
        title: "Analyse des données",
        topics: [
          "Création de tableaux croisés dynamiques",
          "Champs, filtres, regroupements et calculs",
          "Segments et actualisation des données",
        ],
      },
      {
        duration: "2 heures",
        title: "Graphiques et reporting",
        topics: [
          "Choix et personnalisation des graphiques",
          "Présentation des indicateurs clés",
          "Mise en page, impression et export PDF",
        ],
      },
      {
        duration: "4 heures",
        title: "Applications professionnelles",
        topics: [
          "Construction d'un outil de gestion",
          "Suivi de caisse, dépenses ou stocks",
          "Projet final et évaluation pratique",
        ],
      },
    ],
    outcomes: {
      kicker: "À la fin de la formation",
      title: "Gagnez en autonomie au quotidien.",
      intro:
        "L'objectif est de passer de la simple utilisation d'Excel à la création de fichiers fiables qui facilitent réellement le travail.",
      items: [
        "Automatiser les calculs et les tâches répétitives",
        "Rechercher et exploiter des informations",
        "Organiser et analyser des données",
        "Créer des tableaux et rapports professionnels",
        "Construire des outils de suivi et de gestion",
        "Présenter clairement les résultats",
      ],
    },
    method: {
      kicker: "Apprendre en pratiquant",
      title: "Une séance, quatre temps.",
      intro:
        "Les explications sont rapidement mises en pratique sur des fichiers et des situations proches du monde professionnel.",
      steps: [
        { value: "20 min", label: "Rappel et introduction" },
        { value: "40 min", label: "Explications et démonstrations" },
        { value: "50 min", label: "Exercices pratiques" },
        { value: "10 min", label: "Correction et questions" },
      ],
    },
    cta: {
      title: "Prêt à aller plus loin avec Excel ?",
      text: "Rejoignez la prochaine session : 24 heures de pratique, en petits groupes, sur des cas professionnels.",
    },
    footerLabel: "FORMATION EXCEL · Perfectionnement pratique",
    summary: {
      order: 2,
      mark: "X",
      eyebrow: "Perfectionnement pratique · Niveau intermédiaire",
      cardTitle: "Excel — Perfectionnement pratique",
      cardSummary:
        "Formules avancées, tableaux croisés dynamiques et outils de gestion : 24 heures de pratique sur des cas professionnels.",
      chips: ["24 h", "6 semaines", "100 % pratique"],
    },
    pricing: {
      heading: "Un tarif simple, sans surprise.",
      intro:
        "Un seul paiement pour l'ensemble de la formation — pas de frais supplémentaires.",
      infos: [
        { label: "Volume total", value: "24 heures" },
        { label: "Rythme", value: "2 séances de 2 heures par semaine" },
        { label: "Durée indicative", value: "6 semaines" },
        { label: "Séances", value: "12 séances de 2 heures" },
        { label: "Niveau", value: "Intermédiaire" },
      ],
      label: "Investissement",
      amount: "54 900",
      currencyNote: "FCFA",
      totalNote: "Paiement unique pour les 24 heures de formation.",
      includedTitle: "Ce qui est inclus :",
      included: [
        "12 séances de 2 heures (24 h au total)",
        "Exercices pratiques sur des cas professionnels",
        "Projet final et évaluation pratique",
        "Corrections et questions à chaque séance",
      ],
    },
  },
  "developpement-web": webDevDetail,
}

/**
 * URL aliases -> canonical formation slug (the slug stored in the DB, used
 * for the /register CTA). `/formations/details/excel` keeps working even
 * though the DB slug is `excel-intermediaire`.
 */
const SLUG_ALIASES: Record<string, string> = {
  excel: "excel-intermediaire",
}

function resolveSlug(slug: string): string {
  const normalized = slug.trim().toLowerCase()
  return SLUG_ALIASES[normalized] ?? normalized
}

export function getFormationDetail(
  slug: string
): FormationDetailEntry | undefined {
  return FORMATION_DETAILS[resolveSlug(slug)]
}

export function hasFormationDetail(slug: string): boolean {
  return resolveSlug(slug) in FORMATION_DETAILS
}

export type FormationSummary = FormationSummaryInfo & {
  slug: string
  layout: FormationDetailEntry["layout"]
}

/** All formations that have a public detail page, in listing order. */
export function getFormationSummaries(): FormationSummary[] {
  return Object.values(FORMATION_DETAILS)
    .map((detail) => ({
      ...detail.summary,
      slug: detail.slug,
      layout: detail.layout,
    }))
    .sort((a, b) => a.order - b.order)
}

/** Summaries of every formation except the given one (alias-aware). */
export function getOtherFormationSummaries(slug: string): FormationSummary[] {
  const current = resolveSlug(slug)
  return getFormationSummaries().filter((summary) => summary.slug !== current)
}
