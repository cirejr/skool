import { Link } from "@tanstack/react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { OtherFormationsSection } from "@/components/formation-summary-cards"
import { getOtherFormationSummaries } from "@/lib/formation-details"
import type {
  WebDevFormationDetail,
  WebPhaseColor,
} from "@/lib/formation-web-dev"
import { Button } from "@workspace/ui/components/button"

const PHASE_COLORS: Record<WebPhaseColor, string> = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  violet: "bg-violet-50 text-violet-700 border-violet-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
}

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-xs font-bold tracking-[0.2em] text-blue-600 uppercase">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 leading-7 text-slate-500">{description}</p>
    </div>
  )
}

export function FormationDetailWeb({
  detail,
}: {
  detail: WebDevFormationDetail
}) {
  const registerLink = (
    <Link to="/register" search={{ formation: detail.slug }} />
  )
  // Pricing-button clicks register as "confirmé" (see lib/api register flow).
  const pricingLink = (
    <Link
      to="/register"
      search={{ formation: detail.slug, source: "pricing" }}
    />
  )

  return (
    <main className="min-h-screen bg-white text-slate-900 print:bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950">
        <div
          aria-hidden
          className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28">
          <div className="mb-8 flex flex-col items-start gap-5">
            <Link
              to="/formations"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 transition hover:text-white print:hidden"
            >
              <span
                aria-hidden
                className="transition-transform group-hover:-translate-x-0.5"
              >
                ←
              </span>
              Nos formations
            </Link>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-blue-200">
              <span aria-hidden className="h-2 w-2 rounded-full bg-blue-400" />
              {detail.badge}
            </div>
          </div>

          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-blue-400 uppercase">
              {detail.eyebrow}
            </p>
            <h1 className="text-4xl leading-tight font-bold tracking-tight text-white sm:text-6xl">
              {detail.titleLines[0]}
              <span className="block text-blue-400">
                {detail.titleLines[1]}
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              {detail.lead}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {detail.tags.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Button
              size="lg"
              nativeButton={false}
              render={registerLink}
              className="mt-10 h-auto gap-3 rounded-xl bg-blue-600 px-7 py-4 text-base font-semibold text-white hover:bg-blue-500 print:hidden"
            >
              Je souhaite m'inscrire
              <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
            </Button>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-10 md:grid-cols-2 md:items-center">
        <div>
          <SectionTitle
            eyebrow={detail.approach.eyebrow}
            title={detail.approach.title}
            description={detail.approach.description}
          />
          <p className="leading-8 text-slate-600">
            {detail.approach.paragraph}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
          <p className="text-sm font-semibold text-slate-500">
            {detail.approach.outcomesTitle}
          </p>
          <ul className="mt-6 space-y-5">
            {detail.approach.outcomes.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-6 text-slate-700"
              >
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Curriculum */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <SectionTitle
            eyebrow={detail.programme.eyebrow}
            title={detail.programme.title}
            description={detail.programme.description}
          />

          <div className="space-y-8">
            {detail.phases.map((phase) => (
              <article
                key={phase.number}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div className="flex gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-sm font-bold ${PHASE_COLORS[phase.color]}`}
                    >
                      {phase.number}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-950">
                        {phase.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {phase.description}
                      </p>
                    </div>
                  </div>
                  <span className="w-fit rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-600">
                    {phase.weeks}
                  </span>
                </div>

                <ul className="grid gap-0 sm:grid-cols-2">
                  {phase.sessions.map((session, index) => (
                    <li
                      key={session.title}
                      className={`flex items-baseline gap-3 px-6 py-4 sm:px-8 ${
                        index % 2 === 0 ? "sm:border-r sm:border-slate-100" : ""
                      } ${index >= 2 ? "border-t border-slate-100" : ""}`}
                    >
                      <span
                        aria-hidden
                        className="text-xs font-bold text-slate-300 tabular-nums"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-semibold text-slate-800">
                        {session.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final project */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <div className="overflow-hidden rounded-3xl bg-blue-600 p-8 text-white sm:p-12">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-blue-200 uppercase">
                {detail.finalProject.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {detail.finalProject.title}
              </h2>
              <p className="mt-5 leading-7 text-blue-100">
                {detail.finalProject.text}
              </p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6">
              <p className="text-sm font-semibold text-blue-100">
                {detail.finalProject.skillsLabel}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {detail.finalProject.skills.map((skill) => (
                  <div
                    key={skill}
                    className="rounded-xl bg-white/10 px-4 py-4 text-center text-sm font-semibold"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practical info */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-10 md:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow={detail.practical.eyebrow}
              title={detail.practical.title}
              description={detail.practical.description}
            />
            <div className="space-y-5">
              {detail.practical.infos.map((info) => (
                <div
                  key={info.label}
                  className="flex flex-col gap-1 border-b border-slate-200 pb-4 sm:flex-row sm:justify-between"
                >
                  <span className="text-sm text-slate-500">{info.label}</span>
                  <span className="text-sm font-semibold text-slate-900 sm:text-right">
                    {info.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-fit rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">
              {detail.pricing.label}
            </p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-tight text-slate-950">
                {detail.pricing.amount}
              </span>
              <span className="font-semibold text-slate-500">
                {detail.pricing.currencyNote}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              {detail.pricing.totalNote}
            </p>

            <div className="my-7 border-t border-slate-100" />

            <p className="text-sm font-semibold text-slate-900">
              {detail.pricing.includedTitle}
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {detail.pricing.included.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="font-bold text-emerald-600">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              nativeButton={false}
              render={pricingLink}
              className="mt-8 flex h-auto w-full gap-3 rounded-xl bg-blue-600 px-6 py-4 text-base font-semibold text-white hover:bg-blue-500 print:hidden"
            >
              Réserver ma place
              <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
            </Button>
            <p className="mt-4 text-center text-xs text-slate-400">
              {detail.pricing.ctaNote}
            </p>
          </div>
        </div>
      </section>

      {/* Other formations */}
      <section className="bg-white py-16 sm:py-20 print:hidden">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <OtherFormationsSection
            summaries={getOtherFormationSummaries(detail.slug)}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-10 text-center text-sm text-slate-400">
        <p className="font-semibold text-white">{detail.footer.title}</p>
        <p className="mt-2">{detail.footer.tagline}</p>
        <p className="mt-6 text-xs text-slate-600">{detail.footer.copyright}</p>
      </footer>
    </main>
  )
}
