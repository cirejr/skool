import * as React from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  Invoice01Icon,
  Mortarboard01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"

import { getFormations, getProspects, getRegistrations } from "@/lib/api"
import { FormationChart } from "@/components/formation-chart"
import { formatDate, formatPrice } from "@/lib/format"
import {
  REGISTRATION_STATUS_LABELS,
  type Formation,
  type Prospect,
  type Registration,
  type RegistrationStatus,
} from "@/lib/types"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Skeleton } from "@workspace/ui/components/skeleton"

export const Route = createFileRoute("/admin/")({
  component: OverviewPage,
})

type OverviewData = {
  prospects: Prospect[]
  registrations: Registration[]
  formations: Formation[]
}

function OverviewPage() {
  const [data, setData] = React.useState<OverviewData>({
    prospects: [],
    registrations: [],
    formations: [],
  })
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [reloadKey, setReloadKey] = React.useState(0)

  React.useEffect(() => {
    let cancelled = false

    async function loadOverview() {
      setLoading(true)
      setError(null)

      const [prospects, registrations, formations] = await Promise.allSettled([
        getProspects(),
        getRegistrations(),
        getFormations(),
      ])
        if (cancelled) return

        const failures = [prospects, registrations, formations].filter(
          (result) => result.status === "rejected"
        )

        setData({
          prospects: prospects.status === "fulfilled" ? prospects.value : [],
          registrations:
            registrations.status === "fulfilled" ? registrations.value : [],
          formations: formations.status === "fulfilled" ? formations.value : [],
        })

        if (failures.length > 0) {
          const reason = failures[0]
          setError(
            reason.status === "rejected" && reason.reason instanceof Error
              ? reason.reason.message
              : "Certaines données n'ont pas pu être chargées."
          )
        }
      if (!cancelled) setLoading(false)
    }

    void loadOverview()

    return () => {
      cancelled = true
    }
  }, [reloadKey])

  const { prospects, registrations, formations } = data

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

  const recentRegistrations = React.useMemo(
    () =>
      [...registrations]
        .sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )
        .slice(0, 5),
    [registrations]
  )

  const formationStats = React.useMemo(() => {
    const map = new Map<
      string,
      { title: string; registrations: number; revenue: number }
    >()

    for (const formation of formations) {
      map.set(formation.title, {
        title: formation.title,
        registrations: 0,
        revenue: 0,
      })
    }

    for (const registration of registrations) {
      const entry = map.get(registration.formation) ?? {
        title: registration.formation,
        registrations: 0,
        revenue: 0,
      }
      entry.registrations += 1
      if (registration.status === "paid") {
        entry.revenue += Number(registration.price ?? 0)
      }
      map.set(registration.formation, entry)
    }

    return [...map.values()].sort((a, b) => b.registrations - a.registrations)
  }, [formations, registrations])

  if (loading && registrations.length === 0 && prospects.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeading onRefresh={() => setReloadKey((key) => key + 1)} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-24 w-full rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-72 w-full rounded-lg" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeading onRefresh={() => setReloadKey((key) => key + 1)} />

      {error ? (
        <Card>
          <CardContent className="flex flex-col items-start gap-2 py-4">
            <p className="font-medium">Certaines données sont indisponibles.</p>
            <p className="text-xs text-muted-foreground">{error}</p>
            <p className="text-xs text-muted-foreground">
              Les endpoints d'administration doivent encore être implémentés
              côté API (voir <code>todo.md</code>).
            </p>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Prospects"
          value={String(prospects.length)}
          hint={`${registrations.length} inscription(s) enregistrée(s)`}
          icon={<HugeiconsIcon icon={UserGroupIcon} strokeWidth={2} />}
        />
        <StatCard
          label="Inscriptions"
          value={String(registrations.length)}
          hint={`${counts.confirmed + counts.paid} confirmée(s)`}
          icon={<HugeiconsIcon icon={Invoice01Icon} strokeWidth={2} />}
        />
        <StatCard
          label="En attente"
          value={String(counts.interested)}
          hint="Statut « Intéressé »"
          icon={<HugeiconsIcon icon={Mortarboard01Icon} strokeWidth={2} />}
        />
        <StatCard
          label="Encaissé"
          value={formatPrice(revenue)}
          hint={`${counts.paid} payée(s)`}
          icon={<HugeiconsIcon icon={Invoice01Icon} strokeWidth={2} />}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Dernières inscriptions</CardTitle>
            <CardDescription>
              Les 5 inscriptions les plus récentes.
            </CardDescription>
            <CardAction>
              <Button
                variant="ghost"
                size="sm"
                nativeButton={false}
                render={<Link to="/admin/registrations" />}
              >
                Tout voir
                <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            {recentRegistrations.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Aucune inscription pour le moment.
              </p>
            ) : (
              <ul className="flex flex-col divide-y">
                {recentRegistrations.map((registration) => (
                  <li
                    key={registration.id}
                    className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <Avatar className="size-8 rounded-full">
                      <AvatarFallback className="rounded-full text-[10px]">
                        {initialsFromName(registration.prospect)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-medium">
                        {registration.prospect}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {registration.formation} ·{" "}
                        {formatDate(registration.created_at)}
                      </span>
                    </div>
                    <StatusBadge status={registration.status} />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition par formation</CardTitle>
            <CardDescription>
              Inscriptions et montant encaissé par formation.
            </CardDescription>
            <CardAction>
              <Button
                variant="ghost"
                size="sm"
                nativeButton={false}
                render={<Link to="/admin/formations" />}
              >
                Gérer
                <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            {formationStats.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Aucune formation pour le moment.
              </p>
            ) : (
              <FormationChart data={formationStats} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function PageHeading({ onRefresh }: { onRefresh: () => void }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-xl font-semibold tracking-tight">
          Vue d'ensemble
        </h1>
        <p className="text-sm text-muted-foreground">
          Un aperçu de vos prospects, inscriptions et formations.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onRefresh}>
          Actualiser
        </Button>
        <Button
          size="sm"
          nativeButton={false}
          render={<Link to="/admin/prospects" />}
        >
          Voir les prospects
          <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
        </Button>
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  hint,
  icon,
}: {
  label: string
  value: string
  hint?: string
  icon?: React.ReactNode
}) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">{label}</span>
          {icon ? (
            <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              {icon}
            </div>
          ) : null}
        </div>
        <span className="font-heading text-xl font-semibold tracking-tight">
          {value}
        </span>
        {hint ? (
          <span className="truncate text-xs text-muted-foreground">{hint}</span>
        ) : null}
      </CardContent>
    </Card>
  )
}

function StatusBadge({ status }: { status: RegistrationStatus }) {
  const variant =
    status === "paid"
      ? "default"
      : status === "confirmed"
        ? "secondary"
        : "outline"

  return <Badge variant={variant}>{REGISTRATION_STATUS_LABELS[status]}</Badge>
}

function initialsFromName(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}
