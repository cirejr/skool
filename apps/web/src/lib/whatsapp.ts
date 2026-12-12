import type { Prospect, RegistrationStatus } from "./types"

/**
 * Normalize a prospect phone number to international digits for wa.me.
 * Handles formats like "+221 77 123 45 67", "00221…", "77 123 45 67"
 * and national "0…" numbers (assumed Senegal, +221, when ambiguous).
 * Returns null for missing/invalid numbers.
 */
export function normalizePhoneForWhatsApp(
  phone?: string | null
): string | null {
  if (!phone) return null

  let digits = phone.replace(/\D/g, "")

  if (digits.startsWith("00")) digits = digits.slice(2)
  if (digits.startsWith("0")) digits = `221${digits.slice(1)}`
  else if (digits.length === 9) digits = `221${digits}`

  if (digits.length < 9 || digits.length > 15) return null
  return digits
}

function formationLabel(prospect: Prospect): string | null {
  return prospect.formations?.[0] ?? null
}

const PAYMENT_NUMBER = "778427300"
const DETAIL_PAGE_BASE = "https://skool-cirejr.netlify.app/formations/details"

type FormationMessageInfo = {
  /** Slug used in the public detail-page URL. */
  slug: string
  /** How the formation is named in "formation en …". */
  phrase: string
  programme: string
  duree: string
  debut?: string
  lieu?: string
  tarif: string
  pitch: string
}

const FORMATION_MESSAGE_INFOS: Record<string, FormationMessageInfo> = {
  "developpement web": {
    slug: "developpement-web",
    phrase: "développement Web",
    programme: "HTML, CSS, JavaScript et PHP.",
    duree: "12 semaines (3 mois)",
    debut: "Janvier 2027 (date à confirmer)",
    lieu: "100 % en ligne",
    tarif: "24 900 FCFA / mois, soit 74 700 FCFA pour les 3 mois",
    pitch:
      "L'idée est de reprendre les fondamentaux du développement Web et de construire ensemble une application complète, sans framework.",
  },
  "excel - intermediaire": {
    slug: "excel-intermediaire",
    phrase: "Excel",
    programme:
      "Formules et fonctions avancées, recherche de données, tableaux croisés dynamiques et graphiques.",
    duree: "24 heures — 12 séances de 2 heures (6 semaines)",
    tarif: "44 900 FCFA en paiement unique",
    pitch:
      "L'idée est de consolider les bases d'Excel et d'aller plus loin : automatiser vos calculs et construire des outils de gestion adaptés à vos besoins professionnels.",
  },
  excel: {
    slug: "excel-intermediaire",
    phrase: "Excel",
    programme:
      "Formules et fonctions avancées, recherche de données, tableaux croisés dynamiques et graphiques.",
    duree: "24 heures — 12 séances de 2 heures (6 semaines)",
    tarif: "44 900 FCFA en paiement unique",
    pitch:
      "L'idée est de consolider les bases d'Excel et d'aller plus loin : automatiser vos calculs et construire des outils de gestion adaptés à vos besoins professionnels.",
  },
}

function normalizeFormationKey(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

function formationInfo(prospect: Prospect): FormationMessageInfo | null {
  const label = formationLabel(prospect)
  if (!label) return null
  return FORMATION_MESSAGE_INFOS[normalizeFormationKey(label)] ?? null
}

function slugifyFormationTitle(title: string): string {
  return normalizeFormationKey(title)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

/** Prefilled WhatsApp message, tailored to the registration status. */
export function buildWhatsAppMessage(
  prospect: Prospect,
  status: RegistrationStatus = "interested"
): string {
  const firstName = prospect.first_name?.trim() || ""
  const formation = formationLabel(prospect)
  const info = formationInfo(prospect)

  if (status === "confirmed") {
    return `Bonjour ${firstName} !

Tu as confirmé ton inscription ${formation ? `à la formation ${formation}` : "à la formation"}.

Je reviens vers toi pour te communiquer les prochaines étapes.

N'hésite pas à me répondre ici si tu as des questions !`
  }

  if (status === "paid") {
    return `Bonjour ${firstName} !

Merci ! Ton paiement ${formation ? `pour la formation ${formation}` : ""} a bien été reçu et ta place est réservée.

Nous te communiquerons les prochaines étapes très bientôt.`
  }

  const phrase = info?.phrase ?? formation?.trim() ?? null
  const slug =
    info?.slug ?? (formation ? slugifyFormationTitle(formation) : null)

  const lines = [
    `Bonjour ${firstName} !`,
    "",
    phrase
      ? `Tu avais récemment rempli le formulaire pour la formation en ${phrase}.`
      : "Tu avais récemment rempli le formulaire sur notre site.",
    "",
    "Je reviens vers toi pour te communiquer les informations concernant la formation :",
  ]

  if (info) {
    lines.push(
      "",
      `- Programme : ${info.programme}`,
      `- Durée : ${info.duree}`,
      ...(info.debut ? [`- Début : ${info.debut}`] : []),
      ...(info.lieu ? [`- Lieu : ${info.lieu}`] : []),
      `- Tarif : ${info.tarif}`,
      "",
      info.pitch
    )
  }

  lines.push(
    "",
    `Si tu souhaites participer, tu peux confirmer ton inscription en effectuant le paiement via Wave / Orange Money au ${PAYMENT_NUMBER}.`,
    "",
    "Une fois le paiement effectué, envoie-moi simplement la confirmation pour que je puisse valider ton inscription."
  )

  if (slug) {
    lines.push(
      "",
      `Pour plus d'informations, tu peux visiter la page "${DETAIL_PAGE_BASE}/${slug}"`
    )
  }

  lines.push("", "Si tu as des questions, n'hésite pas !")

  return lines.join("\n")
}

/**
 * wa.me deep link opening a conversation with the prospect, message
 * prefilled. WhatsApp still requires pressing Send manually — there is
 * no automatic sending without the WhatsApp Business API.
 * Returns null when the prospect has no usable phone number.
 */
export function buildWhatsAppUrl(
  prospect: Prospect,
  status: RegistrationStatus = "interested"
): string | null {
  const phone = normalizePhoneForWhatsApp(prospect.phone)
  if (!phone) return null

  const message = buildWhatsAppMessage(prospect, status)
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
