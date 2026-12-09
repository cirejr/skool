import * as React from "react"
import { createFileRoute } from "@tanstack/react-router"
import { toast } from "sonner"
import { RegistrationsTable } from "@/components/registrations-table"
import { getRegistrations, updateRegistrationStatus } from "@/lib/api"
import { formatPrice } from "@/lib/format"
import {
  REGISTRATION_STATUS_LABELS,
  type Registration,
  type RegistrationStatus,
} from "@/lib/types"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import { Skeleton } from "@workspace/ui/components/skeleton"

export const Route = createFileRoute("/admin/registrations")({
  component: RegistrationsPage,
})

function RegistrationsPage() {
  const [registrations, setRegistrations] = React.useState<Registration[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [reloadKey, setReloadKey] = React.useState(0)
  const [updatingId, setUpdatingId] = React.useState<number | null>(null)

  React.useEffect(() => {
    let cancelled = false
    async function loadRegistrations() {
      setLoading(true)
      setError(null)

      try {
        const rows = await getRegistrations()
        if (!cancelled) setRegistrations(rows)
      } catch (err) {
        if (cancelled) return
        setRegistrations([])
        setError(
          err instanceof Error
            ? err.message
            : "Impossible de charger les inscriptions."
        )
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void loadRegistrations()

    return () => {
      cancelled = true
    }
  }, [reloadKey])

  async function handleStatusChange(id: number, status: RegistrationStatus) {
    setUpdatingId(id)

    try {
      await updateRegistrationStatus(id, status)
      setRegistrations((current) =>
        current.map((registration) =>
          registration.id === id ? { ...registration, status } : registration
        )
      )
      toast.success(`Statut mis à jour : ${REGISTRATION_STATUS_LABELS[status]}.`)
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Impossible de changer le statut."
      )
    } finally {
      setUpdatingId(null)
    }
  }

  const counts = registrations.reduce(
    (acc, registration) => {
      acc[registration.status] += 1
      return acc
    },
    { interested: 0, confirmed: 0, paid: 0 } as Record<
      RegistrationStatus,
      number
    >
  )

  const revenue = registrations
    .filter((registration) => registration.status === "paid")
    .reduce((total, registration) => total + Number(registration.price ?? 0), 0)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-xl font-semibold tracking-tight">
          Inscriptions
        </h1>
        <p className="text-sm text-muted-foreground">
          Suivez les inscriptions aux formations et faites évoluer leur statut.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total" value={String(registrations.length)} />
        <StatCard label="Intéressés" value={String(counts.interested)} />
        <StatCard label="Confirmés" value={String(counts.confirmed)} />
        <StatCard label="Encaissé (payés)" value={formatPrice(revenue)} />
      </div>

      {error ? (
        <Card>
          <CardContent className="flex flex-col items-start gap-2 py-4">
            <p className="font-medium">
              Impossible de charger les inscriptions.
            </p>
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
      ) : loading && registrations.length === 0 ? (
        <div className="flex flex-col gap-2 rounded-lg border p-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-10 w-full" />
          ))}
        </div>
      ) : (
        <RegistrationsTable
          data={registrations}
          onRefresh={() => setReloadKey((key) => key + 1)}
          refreshing={loading}
          onStatusChange={(id, status) => void handleStatusChange(id, status)}
          updatingId={updatingId}
        />
      )}
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="font-heading text-xl font-semibold tracking-tight">
          {value}
        </span>
      </CardContent>
    </Card>
  )
}
