import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { ArrowRight, Award, BookOpen, Check, Clock, Monitor, Target, Wrench } from "lucide-react"
import { Container } from "@/components/marketing/container"
import { Button } from "@/components/ui/button"
import { PATHS } from "@/content/quebec/paths"

type Path = { tag: string; title: string; points: string[]; box: string }

const G = "bg-gradient-to-r from-primary to-chart-2 text-primary-foreground hover:opacity-90"
const H2 = "mb-4 text-balance text-3xl font-bold md:text-4xl"
const FACT_ICONS = [BookOpen, Clock, Monitor, Award]

export async function QuebecPathView({ index }: { index: number }) {
  const t = await getTranslations("quebec")
  const items = t.raw("paths.items") as Path[]
  const path = items[index]
  const detail = PATHS[index]
  const isEntry = index === 0
  const kind = isEntry ? "entry" : "path"
  const home = `/${await getLocale()}`
  const demo = `${home}/demande-demo?parcours=${index}`
  const cta = (
    <Button asChild size="lg" className={G}><Link href={demo}>{t("nav.demo")}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
  )

  return (
    <>
      <section className="bg-gradient-to-br from-primary/5 to-chart-2/5 py-16 md:py-24">
        <Container>
          <Link href={`${home}#parcours`} className="mb-8 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline">{t("pathPage.back")}</Link>
          <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:items-center">
            <div>
              <p className="mb-4 text-sm font-bold tracking-wide text-primary">{path.tag}</p>
              <h1 className="mb-6 text-balance text-4xl font-bold leading-tight md:text-5xl">{path.title}</h1>
              <p className="mb-8 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">{detail.lead}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                {cta}
                <Button asChild size="lg" variant="outline"><a href="#programme">{t("pathPage.seeProgram")}</a></Button>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <h2 className="mb-6 text-lg font-bold">{t("pathPage.facts")}</h2>
              <ul className="space-y-5">
                {(t.raw(`pathPage.${kind}.facts`) as { title: string; text: string }[]).map((fact, i) => {
                  const Icon = FACT_ICONS[i]
                  return (
                    <li key={fact.title} className="flex items-start gap-4">
                      <span className="rounded-lg bg-primary/10 p-2"><Icon className="h-5 w-5 text-primary" /></span>
                      <span><span className="block font-semibold">{fact.title}</span><span className="text-sm text-muted-foreground">{fact.text}</span></span>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-6 border-t border-border pt-6 font-semibold">{t("enterprises.formats.price")}</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="programme" className="scroll-mt-20 py-16 md:py-24">
        <Container>
          <div className="mb-12 text-center">
            <h2 className={H2}>{t(`pathPage.${kind}.programTitle`)}</h2>
            <p className="text-lg text-muted-foreground">{t(`pathPage.${kind}.programText`)}</p>
          </div>
          <ol className={`grid gap-8 md:grid-cols-2 ${isEntry ? "" : "lg:grid-cols-3"}`}>
            {detail.courses.map(({ subtitle, hours, text }, i) => (
              <li key={text} className="flex flex-col rounded-xl border border-border bg-card p-8 transition-all hover:shadow-lg">
                {!isEntry && <p className="mb-3 text-sm font-bold tracking-wide text-primary">{t("pathPage.course", { n: i + 1 })}</p>}
                <h3 className="mb-3 text-xl font-bold">
                  {path.points[i]}
                  {subtitle && <span className="mt-1 block text-base font-semibold text-muted-foreground">{subtitle}</span>}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
                {hours && <p className="mt-auto text-sm font-medium">{t("pathPage.hours", { hours })}</p>}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-8">
              <h2 className="mb-4 text-lg font-bold">{t("pathPage.audience")}</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {detail.audience.map((who) => <li key={who} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{who}</li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-8">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold"><Target className="h-5 w-5 text-primary" />{t(`pathPage.${kind}.project`)}</h2>
              {detail.project.title && <p className="mb-3 text-sm font-semibold">{detail.project.title}</p>}
              {detail.project.text && <p className="text-sm leading-relaxed text-muted-foreground">{detail.project.text}</p>}
              {detail.project.items && (
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {detail.project.items.map((item) => <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>)}
                </ul>
              )}
            </div>
            <div className="rounded-xl border border-border bg-card p-8">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold"><Wrench className="h-5 w-5 text-primary" />{t("paths.toolsLabel")}</h2>
              <p className="mb-3 text-sm font-semibold">{isEntry ? t("pathPage.entry.tools") : path.box}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{t(isEntry ? "pathPage.entry.toolsNote" : "pathPage.toolsNote")}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>{t("pathPage.ctaTitle")}</h2>
            <p className="mb-8 text-pretty text-lg text-muted-foreground">{t(`pathPage.${kind}.ctaText`)}</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              {cta}
              {!isEntry && <Button asChild size="lg" variant="outline"><Link href={`${home}/entreprises#formats`}>{t("enterprises.hero.secondary")}</Link></Button>}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <Container>
          <h2 className="mb-8 text-center text-2xl font-bold">{t("pathPage.others")}</h2>
          <ul className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
            {items.map((item, i) => i !== index && (
              <li key={item.title}>
                <Link href={`${home}/parcours/${PATHS[i].slug}`} className="flex h-full items-center justify-between gap-4 rounded-lg border border-border bg-card p-4 font-medium transition-all hover:border-primary hover:shadow-md">
                  {item.title}<ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
