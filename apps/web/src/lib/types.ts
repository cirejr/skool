export type RegistrationStatus = "interested" | "confirmed" | "paid"

export const REGISTRATION_STATUS_LABELS: Record<RegistrationStatus, string> = {
  interested: "Intéressé",
  confirmed: "Confirmé",
  paid: "Payé",
}

export type Prospect = {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string | null
  created_at: string
  registration_count?: number
  formations?: string[]
}

export type Formation = {
  id: number
  slug: string
  title: string
  price: number | string
  registration_count?: number
}

export type Registration = {
  id: number
  prospect: string
  formation: string
  price: number | string
  status: RegistrationStatus
  created_at: string
}

export type RegisterProspectInput = {
  first_name: string
  last_name: string
  email: string
  phone: string
  formation: string
  /** Set to "confirmed" when the registrant came from a pricing button. */
  status?: "interested" | "confirmed"
}

export type BulkConvertInput = {
  prospect_ids: string[]
  formation_id: number
  status: RegistrationStatus
}
