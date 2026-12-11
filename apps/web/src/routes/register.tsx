import * as React from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  CommandIcon,
  Loading03Icon,
} from "@hugeicons/core-free-icons"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { ApiError, registerProspect } from "@/lib/api"

export const Route = createFileRoute("/register")({
  validateSearch: (
    search: Record<string, unknown>
  ): { formation: string; source?: "pricing" } => ({
    formation: typeof search.formation === "string" ? search.formation : "",
    source: search.source === "pricing" ? "pricing" : undefined,
  }),
  component: RegisterPage,
})

const emptyForm = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
}

function RegisterPage() {
  const { formation, source } = Route.useSearch()
  const formationSlug = formation.trim().toLowerCase()
  const hasFormation = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(formationSlug)
  const formationName = formationSlug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
  const [form, setForm] = React.useState(emptyForm)
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [submittedName, setSubmittedName] = React.useState<string | null>(null)

  function update(field: keyof typeof emptyForm) {
    return (event: React.ChangeEvent<HTMLInputElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }))
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!hasFormation) return
    setError(null)
    setLoading(true)

    try {
      await registerProspect({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        formation: formationSlug,
        // Arrived from a pricing button on a formation detail page:
        // mark the registration "confirmé" instead of a simple prospect.
        status: source === "pricing" ? "confirmed" : undefined,
      })
      setSubmittedName(form.first_name.trim())
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setError(
          "Cet email est déjà enregistré. Nous vous recontacterons bientôt."
        )
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Une erreur est survenue, veuillez réessayer."
        )
      }
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setForm(emptyForm)
    setSubmittedName(null)
    setError(null)
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-muted/30 px-4 py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative w-full max-w-lg">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <HugeiconsIcon
              icon={CommandIcon}
              strokeWidth={2}
              className="size-5"
            />
          </div>
          <div>
            <h1 className="font-heading text-xl font-semibold tracking-tight">
              Skool
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Inscrivez-vous à la prochaine formation.
            </p>
          </div>
        </div>

        {!hasFormation ? (
          <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-8 text-center shadow-sm">
            <h2 className="font-heading text-lg font-semibold">
              Formation non sélectionnée
            </h2>
            <p className="max-w-sm text-sm text-muted-foreground">
              Utilisez le lien d'inscription correspondant à la formation que
              vous souhaitez suivre.
            </p>
          </div>
        ) : submittedName ? (
          <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-8 text-center shadow-sm">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <HugeiconsIcon
                icon={CheckmarkCircle02Icon}
                strokeWidth={2}
                className="size-6"
              />
            </div>
            <div className="space-y-1">
              <h2 className="font-heading text-lg font-semibold">
                Merci{submittedName ? `, ${submittedName}` : ""} !
              </h2>
              <p className="text-sm text-muted-foreground">
                Votre intérêt pour la formation {formationName} a bien été
                enregistré. Nous vous contacterons très vite.
              </p>
            </div>
            <Button variant="outline" className="mt-2" onClick={reset}>
              Inscrire une autre personne
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-xl border bg-card p-6 shadow-sm sm:p-8"
          >
            <div className="rounded-lg border bg-muted/40 px-3 py-2.5">
              <p className="text-xs text-muted-foreground">Formation choisie</p>
              <p className="mt-0.5 text-sm font-medium">{formationName}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="first_name">Prénom</Label>
                <Input
                  id="first_name"
                  autoComplete="given-name"
                  placeholder="Awa"
                  className="h-9"
                  value={form.first_name}
                  onChange={update("first_name")}
                  minLength={2}
                  maxLength={100}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="last_name">Nom</Label>
                <Input
                  id="last_name"
                  autoComplete="family-name"
                  placeholder="Diop"
                  className="h-9"
                  value={form.last_name}
                  onChange={update("last_name")}
                  minLength={2}
                  maxLength={100}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="awa@exemple.com"
                className="h-9"
                value={form.email}
                onChange={update("email")}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="phone">Téléphone</Label>
              <Input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+221 77 123 45 67"
                className="h-9"
                value={form.phone}
                onChange={update("phone")}
                minLength={9}
                maxLength={20}
                required
              />
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                {error}
              </p>
            ) : null}

            <Button
              type="submit"
              size="lg"
              className="mt-1 w-full"
              disabled={loading}
            >
              {loading ? (
                <HugeiconsIcon
                  icon={Loading03Icon}
                  strokeWidth={2}
                  className="size-4 animate-spin"
                />
              ) : null}
              {loading ? "Envoi…" : "Je m'inscris"}
            </Button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Vous êtes administrateur ?{" "}
          <Link
            to="/login"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Espace admin
          </Link>
        </p>
      </div>
    </div>
  )
}
