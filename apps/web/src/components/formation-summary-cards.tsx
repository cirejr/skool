import { Link } from "@tanstack/react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import type { FormationSummary } from "@/lib/formation-details"
import { cn } from "@workspace/ui/lib/utils"

const ACCENTS: Record<
  FormationSummary["layout"],
  { mark: string; eyebrow: string }
> = {
  standard: {
    mark: "bg-emerald-600 text-white",
    eyebrow: "text-emerald-700",
  },
  web: {
    mark: "bg-blue-600 text-white",
    eyebrow: "text-blue-600",
  },
}

export function FormationSummaryCard({
  summary,
}: {
  summary: FormationSummary
}) {
  const accent = ACCENTS[summary.layout]

  return (
    <Link
      to="/formations/details/$slug"
      params={{ slug: summary.slug }}
      className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,.04)] transition duration-200 outline-none hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_16px_40px_-16px_rgba(16,24,40,.18)] focus-visible:ring-2 focus-visible:ring-slate-900 sm:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          aria-hidden
          className={cn(
            "grid size-11 place-items-center rounded-2xl text-base font-bold",
            accent.mark
          )}
        >
          {summary.mark}
        </span>
        <span
          aria-hidden
          className="grid size-9 place-items-center rounded-full border border-slate-200 text-slate-400 transition group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white"
        >
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            strokeWidth={2}
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </div>

      <p
        className={cn(
          "mt-6 text-[11px] font-bold tracking-[0.16em] uppercase",
          accent.eyebrow
        )}
      >
        {summary.eyebrow}
      </p>
      <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-950">
        {summary.cardTitle}
      </h3>
      <p className="mt-2.5 text-sm leading-6 text-slate-500">
        {summary.cardSummary}
      </p>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-1.5">
          {summary.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
            >
              {chip}
            </span>
          ))}
        </div>
        <p className="mt-5 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-900">
          Découvrir le programme
        </p>
      </div>
    </Link>
  )
}

export function FormationSummaryGrid({
  summaries,
}: {
  summaries: FormationSummary[]
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      {summaries.map((summary) => (
        <FormationSummaryCard key={summary.slug} summary={summary} />
      ))}
    </div>
  )
}

/**
 * "Nos autres formations" section used at the bottom of detail pages:
 * cards for the other formations plus a link back to the full listing.
 */
export function OtherFormationsSection({
  summaries,
}: {
  summaries: FormationSummary[]
}) {
  if (summaries.length === 0) return null

  return (
    <section aria-labelledby="autres-formations-title">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
        <div>
          <p className="mb-2 text-[11px] font-bold tracking-[0.16em] text-slate-400 uppercase">
            Continuer à explorer
          </p>
          <h2
            id="autres-formations-title"
            className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            Nos autres formations
          </h2>
        </div>
        <Link
          to="/formations"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 underline-offset-4 hover:underline"
        >
          Toutes nos formations
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            strokeWidth={2}
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
      <FormationSummaryGrid summaries={summaries} />
    </section>
  )
}
