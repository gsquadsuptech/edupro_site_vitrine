import Image from "next/image"
import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { ArrowRight, BarChart3, CalendarClock, Check, FileCheck, FileSpreadsheet, Layers, Library, MapPin, Monitor, RefreshCw, Users, Zap } from "lucide-react"
import { Container } from "@/components/marketing/container"
import { Button } from "@/components/ui/button"
import atelier from "@/assets/images/quebec/atelier-entreprises.jpg"

type Item = { title: string; text: string }
type Challenge = Item & { answer: string }
type Format = { title: string; lead: string; for: string; points: string[] }

const G = "bg-gradient-to-r from-primary to-chart-2 text-primary-foreground hover:opacity-90"
const H2 = "mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl"

// Les textes sont dans messages/fr/quebec.json. Ces listes suivent le meme ordre.
const CHALLENGE_ICONS = [CalendarClock, Layers, Library, MapPin, RefreshCw, BarChart3]
const FORMAT_ICONS = [Monitor, Users, Zap]
const FOLLOW_ICONS = [BarChart3, FileSpreadsheet, FileCheck]
const HIGHLIGHTED_FORMAT = 1

export async function QuebecEnterprisesView() {
  const t = await getTranslations("quebec.enterprises")
  const list = <T,>(key: string) => t.raw(key) as T[]
  const demo = `/${await getLocale()}/demande-demo`

  return (
    <>
      <section className="relative py-20 md:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="mb-6 text-balance text-4xl font-bold md:text-5xl lg:text-6xl">
                {t("hero.title")} <span className="text-primary">{t("hero.highlight")}</span>
              </h1>
              <p className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl">{t("hero.subtitle")}</p>
              <div className="mb-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className={G}><Link href={demo}>{t("formats.cta")}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                <Button asChild size="lg" variant="outline"><a href="#formats">{t("hero.secondary")}</a></Button>
              </div>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                {list<string>("hero.checks").map((check) => (
                  <div key={check} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{check}</div>
                ))}
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={atelier} alt={t("hero.imageAlt")} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
            {list<{ value: string; label: string }>("hero.stats").map(({ value, label }) => (
              <div key={label} className="rounded-lg bg-muted/50 p-4 text-center">
                <div className="text-2xl font-bold text-primary">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-muted/30 py-20 md:py-32">
        <Container>
          <div className="mb-16 text-center">
            <h2 className={H2}>{t("challenges.title")}</h2>
            <p className="text-lg text-muted-foreground">{t("challenges.subtitle")}</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {list<Challenge>("challenges.items").map((x, i) => {
              const Icon = CHALLENGE_ICONS[i]
              return (
                <div key={x.title} className="flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg">
                  <div className="mb-4 inline-flex self-start rounded-lg bg-primary/10 p-3"><Icon className="h-6 w-6 text-primary" /></div>
                  <h3 className="mb-2 text-lg font-bold">{x.title}</h3>
                  <p className="mb-4 text-sm text-muted-foreground">{x.text}</p>
                  <div className="mt-auto rounded-lg bg-primary/5 p-3">
                    <p className="mb-1 text-xs font-semibold text-primary">{t("challenges.answer")}</p>
                    <p className="text-sm">{x.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      <section id="formats" className="scroll-mt-20 py-20 md:py-32">
        <Container>
          <div className="mb-16 text-center">
            <h2 className={H2}>{t("formats.title")}</h2>
            <p className="text-lg text-muted-foreground">{t("formats.subtitle")}</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {list<Format>("formats.items").map((x, i) => {
              const Icon = FORMAT_ICONS[i]
              const highlight = i === HIGHLIGHTED_FORMAT
              return (
                <div key={x.title} className={`flex flex-col rounded-2xl border p-8 ${highlight ? "border-primary bg-primary/5" : "border-border bg-card"}`}>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10"><Icon className="h-6 w-6 text-primary" /></div>
                  <h3 className="mb-2 text-xl font-bold">{x.title}</h3>
                  <p className="mb-2 text-lg font-semibold text-primary">{x.lead}</p>
                  <p className="mb-6 text-sm text-muted-foreground">{x.for}</p>
                  <ul className="mb-8 space-y-3 border-t border-border pt-6 text-sm">
                    {x.points.map((point) => (
                      <li key={point} className="flex items-start gap-3"><Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" /><span className="text-muted-foreground">{point}</span></li>
                    ))}
                  </ul>
                  <p className="mb-4 mt-auto text-sm font-semibold">{t("formats.price")}</p>
                  <Button asChild size="lg" variant={highlight ? "default" : "outline"} className={`w-full ${highlight ? G : ""}`}>
                    <Link href={demo} aria-label={`${t("formats.cta")} : ${x.title}`}>{t("formats.cta")}<ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="bg-muted/30 py-20 md:py-32">
        <Container>
          <div className="mb-16 text-center"><h2 className={H2}>{t("steps.title")}</h2></div>
          <ol className="grid gap-8 md:grid-cols-3">
            {list<Item>("steps.items").map((x, i) => (
              <li key={x.title} className="rounded-xl border border-border bg-card p-8">
                <div className="mb-4 text-4xl font-bold text-primary" aria-hidden="true">{i + 1}</div>
                <h3 className="mb-2 text-lg font-bold">{x.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{x.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 md:py-32">
        <Container>
          <div className="mb-16 text-center"><h2 className={H2}>{t("follow.title")}</h2></div>
          <div className="grid gap-8 md:grid-cols-3">
            {list<Item>("follow.items").map((x, i) => {
              const Icon = FOLLOW_ICONS[i]
              return (
                <div key={x.title} className="rounded-xl border border-border bg-card p-8 transition-all hover:shadow-lg">
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3"><Icon className="h-6 w-6 text-primary" /></div>
                  <h3 className="mb-2 text-lg font-bold">{x.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{x.text}</p>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="bg-muted/30 py-20 md:py-32">
        <Container>
          <div className="mb-16 text-center"><h2 className={H2}>{t("faq.title")}</h2></div>
          <div className="mx-auto max-w-3xl space-y-4">
            {list<{ q: string; a: string }>("faq.items").map(({ q, a }) => (
              <details key={q} className="group rounded-lg border border-border bg-card p-4 transition-all hover:shadow-md">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-foreground">
                  {q}
                  <span aria-hidden="true" className="transition-transform group-open:rotate-180">▼</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-gradient-to-br from-primary/5 to-chart-2/5 py-20 md:py-32">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>{t("cta.title")}</h2>
            <p className="mb-8 text-pretty text-lg text-muted-foreground">{t("cta.text")}</p>
            <Button asChild size="lg" className={G}><Link href={demo}>{t("formats.cta")}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </Container>
      </section>
    </>
  )
}
