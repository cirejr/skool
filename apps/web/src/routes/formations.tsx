import { Link, createFileRoute } from "@tanstack/react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import { CommandIcon } from "@hugeicons/core-free-icons"

import { FormationSummaryGrid } from "@/components/formation-summary-cards"
import { getFormationSummaries } from "@/lib/formation-details"

export const Route = createFileRoute("/formations")({
  head: () => ({
    meta: [
      { title: "Nos formations — Skool" },
      {
        name: "description",
        content:
          "Découvrez nos formations pratiques : Excel et Développement Web. Programmes détaillés, formats et modalités d'inscription.",
      },
    ],
  }),
  component: FormationsPage,
})

function FormationsPage() {
  const summaries = getFormationSummaries()

  return (
    <div className="min-h-svh bg-[#fbfcf9] text-slate-950 print:bg-white">
      <main className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-8 sm:pt-8 sm:pb-24">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-5 print:hidden">
          <Link to="/formations" className="flex items-center gap-3">
            <span
              aria-hidden
              className="grid size-[38px] place-items-center rounded-xl bg-slate-950 text-white"
            >
              <HugeiconsIcon
                icon={CommandIcon}
                strokeWidth={2}
                className="size-5"
              />
            </span>
            <span className="leading-tight font-extrabold tracking-[-0.03em]">
              SKOOL
              <small className="block text-[10px] font-bold tracking-[0.14em] text-slate-400 uppercase">
                Formations professionnelles
              </small>
            </span>
          </Link>
          <p className="hidden text-xs font-semibold tracking-[0.08em] text-slate-400 uppercase sm:block">
            Programme pédagogique · 2026
          </p>
        </header>

        {/* Heading */}
        <section className="max-w-2xl pt-12 pb-10 sm:pt-20 sm:pb-14">
          <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-slate-400 uppercase">
            <span aria-hidden className="h-0.5 w-[22px] bg-slate-950" />
            Catalogue
          </p>
          <h1 className="text-4xl leading-[1.05] font-bold tracking-[-0.04em] sm:text-6xl">
            Nos formations
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
            Des programmes courts et pratiques, pensés pour être immédiatement
            utiles au quotidien. Choisissez un parcours pour découvrir le
            programme détaillé.
          </p>
        </section>

        <FormationSummaryGrid summaries={summaries} />

        {/* Footnote */}
        <footer className="mt-12 flex flex-col items-start gap-1 border-t border-slate-200/70 pt-5 text-xs text-slate-400 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
          <p>
            <strong className="font-semibold text-slate-700">SKOOL</strong> ·
            Formations pratiques, en petits groupes
          </p>
          <p>Chaque programme est indicatif et adaptable aux participants.</p>
        </footer>
      </main>
    </div>
  )
}
