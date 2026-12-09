export function fullName(person: {
  first_name: string
  last_name: string
}): string {
  return `${person.first_name} ${person.last_name}`.trim()
}

export function initials(person: {
  first_name: string
  last_name: string
}): string {
  const value =
    `${person.first_name?.[0] ?? ""}${person.last_name?.[0] ?? ""}`.toUpperCase()
  return value || "?"
}

export function formatDate(value?: string | null): string {
  if (!value) return "—"

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date)
}

export function formatPrice(value?: number | string | null): string {
  const amount = Number(value ?? 0)
  if (Number.isNaN(amount)) return "—"

  return `${new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  }).format(amount)} FCFA`
}

export function isWithinLastDays(value: string, days: number): boolean {
  const timestamp = new Date(value).getTime()
  if (Number.isNaN(timestamp)) return false

  return Date.now() - timestamp <= days * 24 * 60 * 60 * 1000
}
