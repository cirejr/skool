import type { MappedError } from "./types"

const PG_ERRORS: Record<string, MappedError> = {
  "23505": { status: 409, message: "Already registered" },
  "22001": { status: 400, message: "Field too long" },
}
const GENERIC_ERROR: MappedError = {
  status: 500,
  message: "Internal server error",
}

export function mapPgError(e: unknown): MappedError {
  const errno = (e as { errno?: string } | null)?.errno
  return PG_ERRORS[errno ?? ""] ?? GENERIC_ERROR
}

export function slugify(title: string) {
  return title
    .trim()
    .toLocaleLowerCase("fr-FR")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // removes accents
    .replace(/[^a-z0-9]+/g, "-") // spaces/punctuation → hyphen
    .replace(/^-+|-+$/g, "") // trim surrounding hyphens
}
