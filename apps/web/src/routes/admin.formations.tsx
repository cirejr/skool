import * as React from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Add01Icon,
  Copy01Icon,
  Delete02Icon,
  Loading03Icon,
  Mortarboard01Icon,
  PencilEdit01Icon,
  Refresh01Icon,
} from "@hugeicons/core-free-icons"

import { useIsMobile } from "@/hooks/use-mobile"
import {
  ApiError,
  createFormation,
  deleteFormation,
  getFormations,
  updateFormation,
} from "@/lib/api"
import { formatPrice } from "@/lib/format"
import { hasFormationDetail } from "@/lib/formation-details"
import { copyToClipboard } from "@/lib/clipboard"
import type { Formation } from "@/lib/types"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@workspace/ui/components/drawer"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Separator } from "@workspace/ui/components/separator"
import { Skeleton } from "@workspace/ui/components/skeleton"

export const Route = createFileRoute("/admin/formations")({
  component: FormationsPage,
})

type DrawerState =
  | { mode: "create" }
  | { mode: "edit"; formation: Formation }
  | { mode: "delete"; formation: Formation }
  | null

function FormationsPage() {
  const [formations, setFormations] = React.useState<Formation[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [reloadKey, setReloadKey] = React.useState(0)
  const [drawer, setDrawer] = React.useState<DrawerState>(null)

  React.useEffect(() => {
    let cancelled = false
    async function loadFormations() {
      setLoading(true)
      setError(null)

      try {
        const rows = await getFormations()
        if (!cancelled) setFormations(rows)
      } catch (err) {
        if (cancelled) return
        setFormations([])
        setError(
          err instanceof Error
            ? err.message
            : "Impossible de charger les formations."
        )
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void loadFormations()

    return () => {
      cancelled = true
    }
  }, [reloadKey])

  const totalSeats = formations.reduce(
    (total, formation) => total + Number(formation.registration_count ?? 0),
    0
  )

  async function copyRegistrationLink(formation: Formation) {
    const url = `${window.location.origin}/register?formation=${encodeURIComponent(formation.slug)}`
    if (await copyToClipboard(url)) {
      toast.success(`Lien pour « ${formation.title} » copié.`)
    } else {
      toast.error("Impossible de copier le lien.")
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-xl font-semibold tracking-tight">
            Formations
          </h1>
          <p className="text-sm text-muted-foreground">
            Le catalogue utilisé pour convertir les prospects en inscriptions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setReloadKey((key) => key + 1)}
            disabled={loading}
          >
            <HugeiconsIcon
              icon={Refresh01Icon}
              strokeWidth={2}
              className={loading ? "animate-spin" : undefined}
            />
            <span className="hidden sm:inline">Actualiser</span>
          </Button>
          <Button size="sm" onClick={() => setDrawer({ mode: "create" })}>
            <HugeiconsIcon icon={Add01Icon} strokeWidth={2} />
            Nouvelle formation
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card size="sm">
          <CardContent className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Formations</span>
            <span className="font-heading text-2xl font-semibold tracking-tight">
              {formations.length}
            </span>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardContent className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">
              Inscriptions cumulées
            </span>
            <span className="font-heading text-2xl font-semibold tracking-tight">
              {totalSeats}
            </span>
          </CardContent>
        </Card>
      </div>

      {error ? (
        <Card>
          <CardContent className="flex flex-col items-start gap-2 py-4">
            <p className="font-medium">Impossible de charger les formations.</p>
            <p className="text-xs text-muted-foreground">{error}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setReloadKey((key) => key + 1)}
            >
              Réessayer
            </Button>
          </CardContent>
        </Card>
      ) : loading && formations.length === 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-36 w-full rounded-lg" />
          ))}
        </div>
      ) : formations.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <HugeiconsIcon icon={Mortarboard01Icon} strokeWidth={2} />
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-medium">Aucune formation</p>
              <p className="text-sm text-muted-foreground">
                Créez une première formation pour convertir vos prospects.
              </p>
            </div>
            <Button size="sm" onClick={() => setDrawer({ mode: "create" })}>
              <HugeiconsIcon icon={Add01Icon} strokeWidth={2} />
              Créer une formation
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {formations.map((formation) => (
            <Card key={formation.id} className="flex flex-col">
              <CardContent className="flex flex-1 flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="truncate font-medium">
                      {formation.title}
                    </span>
                    <span className="font-heading text-lg font-semibold tracking-tight">
                      {formatPrice(formation.price)}
                    </span>
                  </div>
                  <Badge variant="secondary">
                    {formation.registration_count ?? 0} inscrit(s)
                  </Badge>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2">
                  {hasFormationDetail(formation.slug) ? (
                    <Button
                      variant="outline"
                      size="sm"
                      nativeButton={false}
                      render={
                        <Link
                          to="/formations/details/$slug"
                          params={{ slug: formation.slug }}
                        />
                      }
                    >
                      Page détaillée
                    </Button>
                  ) : null}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void copyRegistrationLink(formation)}
                  >
                    <HugeiconsIcon icon={Copy01Icon} strokeWidth={2} />
                    Lien d'inscription
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDrawer({ mode: "edit", formation })}
                  >
                    <HugeiconsIcon icon={PencilEdit01Icon} strokeWidth={2} />
                    Modifier
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setDrawer({ mode: "delete", formation })}
                    aria-label={`Supprimer ${formation.title}`}
                  >
                    <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <FormationDrawer
        key={
          drawer
            ? `${drawer.mode}-${"formation" in drawer ? drawer.formation.id : "new"}`
            : "closed"
        }
        state={drawer}
        onClose={() => setDrawer(null)}
        onSaved={() => {
          setDrawer(null)
          setReloadKey((key) => key + 1)
        }}
      />
    </div>
  )
}

function FormationDrawer({
  state,
  onClose,
  onSaved,
}: {
  state: DrawerState
  onClose: () => void
  onSaved: () => void
}) {
  const isMobile = useIsMobile()
  const open = state !== null

  const editing = state?.mode === "edit" ? state.formation : null
  const removing = state?.mode === "delete" ? state.formation : null

  const [title, setTitle] = React.useState(() => editing?.title ?? "")
  const [price, setPrice] = React.useState(() =>
    editing ? String(Number(editing.price ?? 0)) : ""
  )
  const [submitting, setSubmitting] = React.useState(false)
  const [formError, setFormError] = React.useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const trimmed = title.trim()
    const amount = Number(price)

    if (!trimmed) {
      setFormError("Le nom de la formation est requis.")
      return
    }

    if (!Number.isFinite(amount) || amount < 0) {
      setFormError("Le prix doit être un nombre positif.")
      return
    }

    setSubmitting(true)

    try {
      if (editing) {
        await updateFormation(editing.id, { title: trimmed, price: amount })
        toast.success("Formation mise à jour.")
      } else {
        await createFormation({ title: trimmed, price: amount })
        toast.success("Formation créée.")
      }
      onSaved()
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "L'enregistrement a échoué."
      )
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    if (!removing) return

    setSubmitting(true)
    setFormError(null)

    try {
      await deleteFormation(removing.id)
      toast.success("Formation supprimée.")
      onSaved()
    } catch (err) {
      setFormError(
        err instanceof ApiError && err.status === 409
          ? "Cette formation a des inscriptions et ne peut pas être supprimée."
          : err instanceof Error
            ? err.message
            : "La suppression a échoué."
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Drawer
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
      swipeDirection={isMobile ? "down" : "right"}
    >
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>
            {removing
              ? "Supprimer la formation"
              : editing
                ? "Modifier la formation"
                : "Nouvelle formation"}
          </DrawerTitle>
          <DrawerDescription>
            {removing
              ? "Cette action est définitive."
              : "Ces informations seront visibles lors de la conversion des prospects."}
          </DrawerDescription>
        </DrawerHeader>

        {removing ? (
          <div className="flex flex-col gap-4 overflow-y-auto p-4">
            <p className="text-sm">
              Voulez-vous vraiment supprimer{" "}
              <span className="font-medium">{removing.title}</span> ? Les
              inscriptions existantes doivent d'abord être supprimées côté base.
            </p>

            {formError ? (
              <p
                role="alert"
                className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                {formError}
              </p>
            ) : null}
          </div>
        ) : (
          <form
            id="formation-form"
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 overflow-y-auto p-4"
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="formation-title">Nom</Label>
              <Input
                id="formation-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Ex. Développement web"
                className="h-9"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="formation-price">Prix (FCFA)</Label>
              <Input
                id="formation-price"
                type="number"
                min={0}
                step={1}
                inputMode="numeric"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="50000"
                className="h-9"
                required
              />
            </div>

            <Separator />

            {formError ? (
              <p
                role="alert"
                className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                {formError}
              </p>
            ) : null}
          </form>
        )}

        <DrawerFooter>
          {removing ? (
            <Button
              variant="destructive"
              onClick={() => void handleDelete()}
              disabled={submitting}
            >
              {submitting ? (
                <HugeiconsIcon
                  icon={Loading03Icon}
                  strokeWidth={2}
                  className="size-4 animate-spin"
                />
              ) : null}
              Supprimer
            </Button>
          ) : (
            <Button type="submit" form="formation-form" disabled={submitting}>
              {submitting ? (
                <HugeiconsIcon
                  icon={Loading03Icon}
                  strokeWidth={2}
                  className="size-4 animate-spin"
                />
              ) : null}
              {editing ? "Enregistrer" : "Créer la formation"}
            </Button>
          )}
          <DrawerClose render={<Button variant="outline" />}>
            Annuler
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
