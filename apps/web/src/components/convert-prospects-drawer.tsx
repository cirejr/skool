import * as React from "react"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import { Loading03Icon } from "@hugeicons/core-free-icons"
import { ApiError, bulkConvert, getFormations } from "@/lib/api"
import {
  REGISTRATION_STATUS_LABELS,
  type Formation,
  type RegistrationStatus,
} from "@/lib/types"
import { formatPrice } from "@/lib/format"
import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@workspace/ui/components/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@workspace/ui/components/drawer"
import { Label } from "@workspace/ui/components/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { Separator } from "@workspace/ui/components/separator"

const STATUSES: RegistrationStatus[] = ["interested", "confirmed", "paid"]

export function ConvertProspectsDrawer({
  open,
  onOpenChange,
  prospectIds,
  onConverted,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  prospectIds: string[]
  onConverted?: () => void
}) {
  const isMobile = useIsMobile()
  const [formations, setFormations] = React.useState<Formation[]>([])
  const [formationId, setFormationId] = React.useState("")
  const [status, setStatus] = React.useState<RegistrationStatus>("interested")
  const [loading, setLoading] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!open) return

    let cancelled = false
    async function loadFormations() {
      setLoading(true)
      setError(null)
      setFormationId("")
      setStatus("interested")

      try {
        const rows = await getFormations()
        if (!cancelled) setFormations(rows)
      } catch (err) {
        if (cancelled) return
        setFormations([])
        setError(
          err instanceof ApiError && err.status === 404
            ? "La liste des formations n'est pas encore disponible."
            : err instanceof Error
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
  }, [open])

  async function handleConvert() {
    if (!formationId || prospectIds.length === 0) return

    setSubmitting(true)
    setError(null)

    try {
      const result = await bulkConvert({
        prospect_ids: prospectIds,
        formation_id: Number(formationId),
        status,
      })

      const skipped = result.skipped > 0 ? `, ${result.skipped} ignoré(s)` : ""
      toast.success(`${result.created} inscription(s) créée(s)${skipped}.`)

      onConverted?.()
      onOpenChange(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "La conversion a échoué.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      swipeDirection={isMobile ? "down" : "right"}
    >
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Convertir en inscription</DrawerTitle>
          <DrawerDescription>
            {prospectIds.length} prospect(s) sélectionné(s). Choisissez la
            formation et le statut initial.
          </DrawerDescription>
        </DrawerHeader>

        <div className="flex flex-col gap-4 overflow-y-auto p-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="formation">Formation</Label>
            <Select
              value={formationId}
              onValueChange={(value) => setFormationId(value ?? "")}
              items={formations.map((formation) => ({
                label: `${formation.title} — ${formatPrice(formation.price)}`,
                value: String(formation.id),
              }))}
              disabled={loading || formations.length === 0}
            >
              <SelectTrigger id="formation" className="w-full">
                <SelectValue placeholder="Choisir une formation" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {formations.map((formation) => (
                    <SelectItem key={formation.id} value={String(formation.id)}>
                      {formation.title} — {formatPrice(formation.price)}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            {loading ? (
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <HugeiconsIcon
                  icon={Loading03Icon}
                  strokeWidth={2}
                  className="size-3 animate-spin"
                />
                Chargement des formations…
              </p>
            ) : null}
            {!loading && formations.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                Aucune formation disponible pour le moment.
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="status">Statut initial</Label>
            <Select
              value={status}
              onValueChange={(value) => setStatus(value as RegistrationStatus)}
              items={STATUSES.map((value) => ({
                label: REGISTRATION_STATUS_LABELS[value],
                value,
              }))}
            >
              <SelectTrigger id="status" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {STATUSES.map((value) => (
                    <SelectItem key={value} value={value}>
                      {REGISTRATION_STATUS_LABELS[value]}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Les prospects déjà inscrits à cette formation seront ignorés.
            </p>
          </div>

          <Separator />

          {error ? (
            <p
              role="alert"
              className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </p>
          ) : null}
        </div>

        <DrawerFooter>
          <Button
            onClick={() => void handleConvert()}
            disabled={!formationId || submitting || prospectIds.length === 0}
          >
            {submitting ? (
              <HugeiconsIcon
                icon={Loading03Icon}
                strokeWidth={2}
                className="size-4 animate-spin"
              />
            ) : null}
            {submitting
              ? "Conversion…"
              : `Convertir ${prospectIds.length} prospect(s)`}
          </Button>
          <DrawerClose render={<Button variant="outline" />}>
            Annuler
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
