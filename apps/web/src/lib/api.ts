import { clearSession, getToken } from "./auth"
import type {
  BulkConvertInput,
  Formation,
  Prospect,
  RegisterProspectInput,
  Registration,
  RegistrationStatus,
} from "./types"

const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "")

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE"
  body?: unknown
  auth?: boolean
}

async function request<T>(
  path: string,
  { method = "GET", body, auth = true }: RequestOptions = {}
): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" }

  if (body !== undefined) headers["Content-Type"] = "application/json"

  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, "Impossible de joindre le serveur.")
  }

  const raw = await response.text()
  let payload: unknown
  try {
    payload = raw ? JSON.parse(raw) : null
  } catch {
    payload = raw
  }

  if (!response.ok) {
    if (response.status === 401 && auth) {
      clearSession()
      window.location.assign("/login")
    }

    const data = payload as { error?: string; message?: string } | string | null
    const message =
      typeof data === "string"
        ? data
        : (data?.error ??
          data?.message ??
          "Une erreur est survenue, veuillez réessayer.")

    throw new ApiError(response.status, message)
  }

  return payload as T
}

function unwrapList<T>(payload: unknown): T[] {
  const candidates = [
    (payload as { data?: unknown })?.data,
    (payload as { data?: { data?: unknown } })?.data?.data,
    (
      payload as {
        data?: { success?: { data?: unknown } }
      }
    )?.data?.success?.data,
    payload,
  ]

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) return candidate as T[]
  }

  return []
}

export async function signIn(email: string, password: string) {
  const payload = await request<{ data: { accessToken: string } }>(
    "/api/auth/sign-in",
    {
      method: "POST",
      body: { email, password },
      auth: false,
    }
  )

  return payload.data
}

export async function registerProspect(input: RegisterProspectInput) {
  return request<{ data: Prospect; message?: string }>("/api/register", {
    method: "POST",
    body: input,
    auth: false,
  })
}

export async function getProspects(): Promise<Prospect[]> {
  const payload = await request<unknown>("/api/admin/prospects")
  return unwrapList<Prospect>(payload)
}

export async function getFormations(): Promise<Formation[]> {
  const payload = await request<unknown>("/api/admin/formations")
  return unwrapList<Formation>(payload)
}

export type FormationInput = {
  title: string
  price: number
}

export async function createFormation(input: FormationInput) {
  const payload = await request<{ data: Formation }>("/api/admin/formations", {
    method: "POST",
    body: input,
  })

  return payload.data
}

export async function updateFormation(
  id: number,
  input: Partial<FormationInput>
) {
  const payload = await request<{ data: Formation }>(
    `/api/admin/formations/${id}`,
    {
      method: "PATCH",
      body: input,
    }
  )

  return payload.data
}

export async function deleteFormation(id: number) {
  return request<{ data?: unknown }>(`/api/admin/formations/${id}`, {
    method: "DELETE",
  })
}

export async function bulkConvert(input: BulkConvertInput) {
  const payload = await request<{
    data: { created: number; skipped: number }
  }>("/api/admin/registrations/bulk", {
    method: "POST",
    body: input,
  })

  return payload.data
}

export async function getRegistrations(): Promise<Registration[]> {
  const payload = await request<unknown>("/api/admin/registrations")
  return unwrapList<Registration>(payload)
}

export async function updateRegistrationStatus(
  id: number,
  status: RegistrationStatus
) {
  const payload = await request<{ data: Registration }>(
    `/api/admin/registrations/${id}/status`,
    {
      method: "PATCH",
      body: { status },
    }
  )

  return payload.data
}
