import { Link, createFileRoute } from "@tanstack/react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  CommandIcon,
} from "@hugeicons/core-free-icons"

import { FormationDetailWeb } from "@/components/formation-detail-web"
import { OtherFormationsSection } from "@/components/formation-summary-cards"
import {
  getFormationDetail,
  getOtherFormationSummaries,
} from "@/lib/formation-details"
import { Button } from "@workspace/ui/components/button"

export const Route = createFileRoute("/formations_/details/$slug")({
  head: ({ params }) => {
    const detail = getFormationDetail(params.slug)
    return {
      meta: [
        { title: detail?.metaTitle ?? "Formation — Skool" },
        {
          name: "description",
          content: detail?.metaDescription ?? "Détail de la formation.",
        },
      ],
    }
  },
  component: FormationDetailPage,
})

function FormationDetailPage() {
  const { slug } = Route.useParams()
  const detail = getFormationDetail(slug)

  if (!detail) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-[#fbfcf9] px-4 py-10 text-[#17231d]">
        <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-[#e5ebe5] bg-white p-8 text-center shadow-[0_18px_50px_rgba(24,53,36,.08)]">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-[#eaf5ee] text-[#105b39]">
            <HugeiconsIcon
              icon={CommandIcon}
              strokeWidth={2}
              className="size-6"
            />
          </div>
          <div className="space-y-1">
            <h1 className="text-lg font-semibold tracking-tight">
              Formation introuvable
            </h1>
            <p className="text-sm text-[#65736b]">
              La page « {slug} » n'existe pas encore. Utilisez le lien
              d'inscription de votre formation pour vous inscrire.
            </p>
          </div>
          <Button
            size="lg"
            nativeButton={false}
            render={<Link to="/" />}
            className="bg-[#16764a] text-white hover:bg-[#105b39]"
          >
            Retour à l'accueil
          </Button>
        </div>
      </div>
    )
  }

  if (detail.layout === "web") {
    return <FormationDetailWeb detail={detail} />
  }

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
    <div className="min-h-svh bg-[#fbfcf9] text-[#17231d] print:bg-white">
      <main className="mx-auto max-w-[1120px] px-4 pt-5 pb-12 sm:px-7 sm:pt-7 sm:pb-[72px] print:max-w-none print:p-0">
        {/* Top bar */}
        <header className="mb-7 flex items-center justify-between gap-5 print:hidden">
          <div className="flex items-center gap-3">
            <div className="grid size-[38px] place-items-center rounded-xl bg-[#16764a] text-[19px] font-bold text-white">
              {detail.mark}
            </div>
            <div className="leading-tight font-extrabold tracking-[-0.03em]">
              FORMATION
              <small className="block text-[10px] font-bold tracking-[0.14em] text-[#65736b] uppercase">
                Compétences professionnelles
              </small>
            </div>
          </div>
          <p className="hidden text-xs font-semibold tracking-[0.08em] text-[#65736b] uppercase sm:block">
            Programme pédagogique · 2026
          </p>
        </header>

        <Link
          to="/formations"
          className="group mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#65736b] transition hover:text-[#105b39] print:hidden"
        >
          <span
            aria-hidden
            className="transition-transform group-hover:-translate-x-0.5"
          >
            ←
          </span>
          Nos formations
        </Link>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-[23px] bg-[linear-gradient(125deg,#103f2c_0%,#176b45_58%,#258454_100%)] px-7 py-11 text-white shadow-[0_18px_50px_rgba(24,53,36,.08)] sm:rounded-[30px] sm:px-[62px] sm:py-16 print:py-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-[235px] -right-[100px] size-[420px] rounded-full border border-white/13"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute right-[65px] -bottom-[255px] size-[330px] rounded-full border border-white/13"
          />
          <div className="relative z-10 max-w-[720px]">
            <p className="mb-5 inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] text-[#e5f5b4] uppercase sm:mb-[22px]">
              <span aria-hidden className="h-0.5 w-[22px] bg-[#d9ef79]" />
              {detail.eyebrow}
            </p>
            <h1 className="max-w-[700px] text-[clamp(38px,6vw,66px)] leading-[1.02] font-bold tracking-[-0.065em]">
              {detail.titleLines[0]}
              <br />
              {detail.titleLines[1]}
            </h1>
            <p className="mt-5 max-w-[620px] text-[15px] text-white/82 sm:mt-[22px] sm:text-[17px]">
              {detail.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8">
              <Button
                size="lg"
                nativeButton={false}
                render={registerLink}
                className="h-11 gap-2 rounded-full bg-[#d9ef79] px-5 text-sm font-bold text-[#105b39] hover:bg-[#e5f5b4] print:hidden"
              >
                Je m'inscris
                <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
              </Button>
              {detail.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/22 bg-white/8 px-[13px] py-2 text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section
          aria-label="Informations sur la formation"
          className="relative z-10 mx-3 -mt-[18px] mb-11 grid grid-cols-2 gap-2.5 sm:mx-7 sm:-mt-6 sm:mb-[58px] sm:grid-cols-4 sm:gap-3.5 print:-mt-0 print:mt-6 print:mb-8"
        >
          {detail.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[18px] border border-[#e5ebe5] bg-white px-4 py-4 shadow-[0_8px_28px_rgba(24,53,36,.045)] sm:px-[22px] sm:py-5 print:shadow-none"
            >
              <strong className="block text-2xl leading-[1.1] font-bold tracking-[-0.05em] text-[#105b39] sm:text-[28px]">
                {stat.value}
              </strong>
              <span className="mt-1.5 block text-[11px] font-bold tracking-[0.08em] text-[#65736b] uppercase sm:mt-[7px]">
                {stat.label}
              </span>
            </div>
          ))}
        </section>

        {/* Programme */}
        <section aria-labelledby="programme-title">
          <div className="mb-[22px] block sm:flex sm:items-end sm:justify-between sm:gap-6">
            <div>
              <p className="mb-[7px] text-[11px] font-extrabold tracking-[0.15em] text-[#16764a] uppercase">
                Le parcours
              </p>
              <h2
                id="programme-title"
                className="text-[clamp(26px,3vw,36px)] leading-[1.12] font-bold tracking-[-0.05em]"
              >
                {detail.programmeHeading}
              </h2>
            </div>
            <p className="mt-3 max-w-[370px] text-[13px] text-[#65736b] sm:mt-0">
              {detail.programmeIntro}
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 print:gap-2.5">
            {detail.modules.map((module, index) => (
              <article
                key={module.title}
                className="grid grid-cols-[38px_1fr] gap-3 rounded-[19px] border border-[#e5ebe5] bg-white p-[18px] transition duration-200 hover:-translate-y-[3px] hover:shadow-[0_18px_50px_rgba(24,53,36,.08)] sm:grid-cols-[48px_1fr] sm:gap-4 sm:p-[23px] print:p-4 print:shadow-none print:hover:translate-y-0"
              >
                <div className="grid size-9 place-items-center rounded-[11px] bg-[#eaf5ee] text-sm font-extrabold text-[#105b39] sm:size-11 sm:rounded-[14px]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold tracking-[-0.025em]">
                      {module.title}
                    </h3>
                    <span className="text-[11px] font-extrabold whitespace-nowrap text-[#16764a] uppercase">
                      {module.duration}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {module.topics.map((topic) => (
                      <li
                        key={topic}
                        className="relative pl-[15px] text-[13px] text-[#5d6a62] before:absolute before:top-[0.72em] before:left-0 before:size-[5px] before:rounded-full before:bg-[#79ad8b]"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Outcomes */}
        <section
          aria-labelledby="outcomes-title"
          className="mt-11 grid gap-6 rounded-3xl bg-[#f0f6ef] p-6 sm:mt-[62px] sm:grid-cols-[.9fr_1.1fr] sm:gap-[30px] sm:p-8 print:mt-8"
        >
          <div>
            <p className="mb-[7px] text-[11px] font-extrabold tracking-[0.15em] text-[#16764a] uppercase">
              {detail.outcomes.kicker}
            </p>
            <h2
              id="outcomes-title"
              className="max-w-[340px] text-[clamp(26px,3vw,36px)] leading-[1.12] font-bold tracking-[-0.05em]"
            >
              {detail.outcomes.title}
            </h2>
            <p className="mt-3.5 text-sm text-[#65736b]">
              {detail.outcomes.intro}
            </p>
          </div>
          <div className="grid content-center gap-3 sm:grid-cols-2">
            {detail.outcomes.items.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-[13px] border border-[#16764a]/12 bg-white/80 p-[13px] text-xs font-semibold"
              >
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#16764a] text-white">
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    strokeWidth={2.5}
                    className="size-3"
                  />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Method */}
        <section
          aria-labelledby="method-title"
          className="mt-11 sm:mt-[62px] print:mt-8"
        >
          <div className="block sm:flex sm:items-end sm:justify-between sm:gap-6">
            <div>
              <p className="mb-[7px] text-[11px] font-extrabold tracking-[0.15em] text-[#16764a] uppercase">
                {detail.method.kicker}
              </p>
              <h2
                id="method-title"
                className="text-[clamp(26px,3vw,36px)] leading-[1.12] font-bold tracking-[-0.05em]"
              >
                {detail.method.title}
              </h2>
            </div>
            <p className="mt-3 max-w-[370px] text-[13px] text-[#65736b] sm:mt-0">
              {detail.method.intro}
            </p>
          </div>
          <div className="mt-[22px] grid grid-cols-2 gap-3 sm:grid-cols-4">
            {detail.method.steps.map((step) => (
              <div
                key={step.label}
                className="rounded-2xl border border-[#e5ebe5] bg-white p-[19px]"
              >
                <strong className="block text-[22px] font-bold tracking-[-0.04em] text-[#105b39]">
                  {step.value}
                </strong>
                <span className="mt-[5px] block text-xs text-[#65736b]">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section
          aria-labelledby="pricing-title"
          className="mt-11 grid gap-8 sm:mt-[62px] lg:grid-cols-2 lg:gap-14 print:mt-8"
        >
          <div>
            <p className="mb-[7px] text-[11px] font-extrabold tracking-[0.15em] text-[#16764a] uppercase">
              Informations pratiques
            </p>
            <h2
              id="pricing-title"
              className="text-[clamp(26px,3vw,36px)] leading-[1.12] font-bold tracking-[-0.05em]"
            >
              {detail.pricing.heading}
            </h2>
            <p className="mt-3.5 max-w-md text-sm leading-6 text-[#65736b]">
              {detail.pricing.intro}
            </p>
            <dl className="mt-7">
              {detail.pricing.infos.map((info) => (
                <div
                  key={info.label}
                  className="flex flex-col gap-1 border-b border-[#e5ebe5] py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="text-sm text-[#65736b]">{info.label}</dt>
                  <dd className="text-sm font-semibold text-[#17231d] sm:text-right">
                    {info.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="h-fit rounded-3xl border border-[#e5ebe5] bg-white p-7 shadow-[0_8px_28px_rgba(24,53,36,.045)] sm:p-8 print:shadow-none">
            <p className="text-sm font-semibold text-[#65736b]">
              {detail.pricing.label}
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-2">
              <span className="text-5xl font-bold tracking-[-0.04em] text-[#105b39]">
                {detail.pricing.amount}
              </span>
              <span className="font-semibold text-[#65736b]">
                {detail.pricing.currencyNote}
              </span>
              <span className="rounded-full bg-[#eaf5ee] px-3 py-1 text-xs font-bold text-[#105b39]">
                Paiement unique
              </span>
            </div>
            <p className="mt-3 text-sm text-[#65736b]">
              {detail.pricing.totalNote}
            </p>

            <div className="my-7 border-t border-[#e5ebe5]" />

            <p className="text-sm font-bold text-[#17231d]">
              {detail.pricing.includedTitle}
            </p>
            <ul className="mt-4 space-y-3">
              {detail.pricing.included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#46564c]"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#16764a] text-white">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      strokeWidth={2.5}
                      className="size-3"
                    />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              nativeButton={false}
              render={pricingLink}
              className="mt-8 h-12 w-full gap-2 rounded-full bg-[#16764a] text-sm font-bold text-white hover:bg-[#105b39] print:hidden"
            >
              Je m'inscris
              <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
            </Button>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-11 flex flex-col items-start gap-4 rounded-3xl bg-[linear-gradient(125deg,#103f2c,#176b45)] p-7 text-white sm:mt-[62px] sm:flex-row sm:items-center sm:justify-between sm:p-8 print:hidden">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.03em] sm:text-2xl">
              {detail.cta.title}
            </h2>
            <p className="mt-1.5 max-w-lg text-sm text-white/80">
              {detail.cta.text}
            </p>
          </div>
          <Button
            size="lg"
            nativeButton={false}
            render={registerLink}
            className="h-11 shrink-0 gap-2 rounded-full bg-[#d9ef79] px-5 text-sm font-bold text-[#105b39] hover:bg-[#e5f5b4]"
          >
            Je m'inscris
            <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
          </Button>
        </section>

        <div className="mt-11 sm:mt-[62px] print:hidden">
          <OtherFormationsSection
            summaries={getOtherFormationSummaries(detail.slug)}
          />
        </div>

        {/* Footer */}
        <footer className="mt-11 flex flex-col items-start gap-1 border-t border-[#e5ebe5] pt-[22px] text-[11px] text-[#65736b] sm:mt-[62px] sm:flex-row sm:items-center sm:justify-between sm:gap-5 print:mt-8">
          <div>
            <strong className="text-[#17231d]">{detail.footerLabel}</strong>
          </div>
          <div>
            Programme indicatif · Contenu adaptable aux besoins des participants
          </div>
        </footer>
      </main>
    </div>
  )
}
