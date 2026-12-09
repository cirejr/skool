import * as React from "react"
import { createFileRoute } from "@tanstack/react-router"
import { DataTable } from "@/components/data-table"
import { ConvertProspectsDrawer } from "@/components/convert-prospects-drawer"
import { getProspects } from "@/lib/api"
import { isWithinLastDays } from "@/lib/format"
import type { Prospect } from "@/lib/types"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import { Skeleton } from "@workspace/ui/components/skeleton"

export const Route = createFileRoute("/admin/prospects")({
  component: ProspectsPage,
})

function ProspectsPage() {
  const [prospects, setProspects] = React.useState<Prospect[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [reloadKey, setReloadKey] = React.useState(0)

  const [convertIds, setConvertIds] = React.useState<string[]>([])
  const [convertOpen, setConvertOpen] = React.useState(false)

  React.useEffect(() => {
    let cancelled = false
    async function loadProspects() {
      setLoading(true)
      setError(null)

      try {
        const rows = await getProspects()
        if (!cancelled) setProspects(rows)
      } catch (err) {
        if (cancelled) return
        setProspects([])
        setError(
          err instanceof Error
            ? err.message
            : "Impossible de charger les prospects."
        )
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void loadProspects()

    return () => {
      cancelled = true
    }
  }, [reloadKey])

  const total = prospects.length
  const recent = prospects.filter((prospect) =>
    isWithinLastDays(prospect.created_at, 7)
  ).length
  const converted = prospects.filter(
    (prospect) => (prospect.registration_count ?? 0) > 0
  ).length

  function startConversion(ids: string[]) {
    if (ids.length === 0) return
    setConvertIds(ids)
    setConvertOpen(true)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-xl font-semibold tracking-tight">
          Prospects
        </h1>
        <p className="text-sm text-muted-foreground">
          Les personnes intéressées par vos formations. Sélectionnez-les pour
          les convertir en inscriptions.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Prospects" value={total} />
        <StatCard label="Nouveaux (7 jours)" value={recent} />
        <StatCard
          label="Convertis"
          value={converted}
          hint={
            total > 0 ? `${Math.round((converted / total) * 100)} %` : undefined
          }
        />
      </div>

      {error ? (
        <Card>
          <CardContent className="flex flex-col items-start gap-2 py-4">
            <p className="font-medium">Impossible de charger les prospects.</p>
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
      ) : loading && prospects.length === 0 ? (
        <div className="flex flex-col gap-2 rounded-lg border p-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-10 w-full" />
          ))}
        </div>
      ) : (
        <DataTable
          key={reloadKey}
          data={prospects}
          onConvert={startConversion}
          onRefresh={() => setReloadKey((key) => key + 1)}
          refreshing={loading}
        />
      )}

      <ConvertProspectsDrawer
        open={convertOpen}
        onOpenChange={(open) => {
          setConvertOpen(open)
          if (!open) setConvertIds([])
        }}
        prospectIds={convertIds}
        onConverted={() => setReloadKey((key) => key + 1)}
      />
    </div>
  )
}

function StatCard({
  label,
  value,
  hint,
}: {
  label: string
  value: number
  hint?: string
}) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="font-heading text-2xl font-semibold tracking-tight">
          {value}
        </span>
        {hint ? (
          <span className="text-xs text-muted-foreground">{hint}</span>
        ) : null}
      </CardContent>
    </Card>
  )
}
