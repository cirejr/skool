const TOKEN_KEY = "skool.token"
const EMAIL_KEY = "skool.email"

type JwtPayload = {
  exp?: number
  sub?: string
}

function parseJwt(token: string): JwtPayload | null {
  try {
    const base64 = token.split(".")[1]?.replace(/-/g, "+").replace(/_/g, "/")
    if (!base64) return null
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "="
    )
    return JSON.parse(atob(padded)) as JwtPayload
  } catch {
    return null
  }
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null

  const token = window.localStorage.getItem(TOKEN_KEY)
  if (!token) return null

  const payload = parseJwt(token)
  if (payload?.exp && payload.exp * 1000 <= Date.now()) {
    clearSession()
    return null
  }

  return token
}

export function getSession(): { email: string; token: string } | null {
  const token = getToken()
  if (!token) return null

  return {
    token,
    email: window.localStorage.getItem(EMAIL_KEY) ?? "",
  }
}

export function setSession(token: string, email: string) {
  window.localStorage.setItem(TOKEN_KEY, token)
  window.localStorage.setItem(EMAIL_KEY, email)
}

export function clearSession() {
  if (typeof window === "undefined") return
  window.localStorage.removeItem(TOKEN_KEY)
  window.localStorage.removeItem(EMAIL_KEY)
}

export function isAuthenticated(): boolean {
  return getToken() !== null
}
