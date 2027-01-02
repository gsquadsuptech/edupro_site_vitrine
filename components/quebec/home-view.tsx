import Image from "next/image"
import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { ArrowRight, Briefcase, Building2, Calculator, CheckCircle2, Compass, FileCheck, GraduationCap, Handshake, Landmark, Languages, Lightbulb, MapPin, Megaphone, School, Users, Video, XCircle } from "lucide-react"
import { Container } from "@/components/marketing/container"
import { Newsletter } from "@/components/sections/newsletter"
import { Button } from "@/components/ui/button"
import { PATHS } from "@/content/quebec/paths"
import atelier from "@/assets/images/quebec/atelier.jpg"
import bureau from "@/assets/images/quebec/bureau.jpg"
import equipe from "@/assets/images/quebec/equipe.jpg"
import formateur from "@/assets/images/quebec/formateur.jpg"
import portable from "@/assets/images/quebec/portable.jpg"

type Problem = { title: string; lead: string; text: string; consequence: string }
type Solution = { title: string; lead: string; text: string; note: string }
type Path = { tag: string; title: string; points: string[]; boxLabel?: string; box: string }
type Figure = { value: string; label: string; text: string }
type Employer = { title: string; lead: string; points: string[] }
type Cta = { title: string; text: string; cta: string }

const G = "bg-gradient-to-r from-primary to-chart-2 text-primary-foreground hover:opacity-90"
const H2 = "mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl"

// Les textes sont dans messages/fr/quebec.json. Ces listes suivent le meme ordre.
const SOLUTIONS = [
  { Icon: Briefcase, image: bureau },
  { Icon: Video, image: formateur },
  { Icon: FileCheck, image: portable },
]
const PATH_ICONS = [Lightbulb, Handshake, Megaphone, Users, Calculator, Compass]
const EMPLOYER_ICONS = [Landmark, Languages, MapPin]

export async function QuebecHomeView() {
  const t = await getTranslations("quebec")
  const list = <T,>(key: string) => t.raw(key) as T[]
  const home = `/${await getLocale()}`
  const demo = `${home}/demande-demo`
  const ctas = [
    { Icon: Building2, href: demo },
    { Icon: School, href: `${demo}?type=institute` },
    { Icon: GraduationCap, href: `${home}/formateurs/candidature` },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-20 md:py-32">
          <Container>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col justify-center">
                <p className="mb-4 text-sm font-bold tracking-wide text-primary">{t("tagline")}</p>
                <h1 className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                  {t("hero.title")}{" "}
                  <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">{t("hero.highlight")}</span>
                </h1>
                <p className="mb-8 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
                  {t("hero.subtitle")}
                </p>
                <div className="mb-6 flex flex-col gap-4 sm:flex-row">
                  <Button asChild size="lg" className={G}><Link href={demo}>{t("nav.demo")}<ArrowRight className="ml-2 h-5 w-5" /></Link></Button>
                  <Button asChild size="lg" variant="outline"><a href="#parcours">{t("hero.secondary")}</a></Button>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  {list<string>("hero.checks").map((check) => (
                    <div key={check} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" />{check}</div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-chart-2/10">
                  <Image src={equipe} alt={t("hero.imageAlt")} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
              {list<{ value: string; label: string }>("hero.stats").map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div className="mb-2 text-3xl font-bold text-primary md:text-4xl">{value}</div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-20 md:py-32">
          <Container>
            <div className="mb-16 text-center">
              <h2 className={H2}>{t("problem.title")}</h2>
              <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">{t("problem.subtitle")}</p>
            </div>
            <div className="mb-12 overflow-hidden rounded-2xl">
              <Image src={atelier} alt={t("problem.imageAlt")} sizes="(min-width: 1400px) 1400px, 100vw" className="h-64 w-full object-cover md:h-80" />
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {list<Problem>("problem.items").map((p) => (
                <div key={p.title} className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg">
                  <XCircle className="mb-4 h-8 w-8 text-destructive" />
                  <h3 className="mb-2 text-xl font-semibold">{p.title}</h3>
                  <div className="mb-3 text-2xl font-bold text-primary">{p.lead}</div>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  <p className="text-sm font-medium text-foreground"><strong>{t("problem.consequence")}</strong> {p.consequence}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center"><p className="text-lg italic text-muted-foreground">{t("problem.closing")}</p></div>
          </Container>
        </section>

        <section className="bg-muted/30 py-20 md:py-32">
          <Container>
            <div className="mb-16 text-center">
              <h2 className={H2}>{t("solution.title")}</h2>
              <p className="mx-auto max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">{t("solution.subtitle")}</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {list<Solution>("solution.items").map((x, i) => {
                const { Icon, image } = SOLUTIONS[i]
                return (
                <div key={x.title} className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:scale-105 hover:shadow-xl">
                  <div className="relative aspect-video overflow-hidden">
                    <Image src={image} alt="" sizes="(min-width: 768px) 33vw, 100vw" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <div className="p-8">
                    <div className="mb-4 inline-flex rounded-lg bg-gradient-to-br from-primary/10 to-chart-2/10 p-3"><Icon className="h-8 w-8 text-primary" /></div>
                    <h3 className="mb-2 text-2xl font-bold">{x.title}</h3>
                    <p className="mb-4 text-sm font-semibold text-primary">{x.lead}</p>
                    <p className="mb-4 leading-relaxed text-muted-foreground">{x.text}</p>
                    <p className="text-sm italic text-muted-foreground">{x.note}</p>
                  </div>
                </div>
                )
              })}
            </div>
          </Container>
        </section>

        <section id="parcours" className="scroll-mt-20 py-20 md:py-32">
          <Container>
            <div className="mb-16 text-center"><h2 className={H2}>{t("paths.title")}</h2></div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {list<Path>("paths.items").map((x, i) => {
                const Icon = PATH_ICONS[i]
                return (
                <div key={x.title} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:scale-[1.02] hover:shadow-2xl">
                  <div className="mb-6 inline-flex self-start rounded-xl bg-gradient-to-br from-primary/10 to-chart-2/10 p-4"><Icon className="h-10 w-10 text-primary" /></div>
                  <p className="mb-3 text-sm font-bold tracking-wide text-primary">{x.tag}</p>
                  <h3 className="mb-6 text-xl font-bold leading-tight">{x.title}</h3>
                  <ul className="mb-6 space-y-3">
                    {x.points.map((b) => <li key={b} className="flex items-start gap-2 text-sm"><span className="mt-0.5 text-primary">✓</span><span className="text-muted-foreground">{b}</span></li>)}
                  </ul>
                  <div className="mb-6 mt-auto rounded-lg bg-muted/50 p-4">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{x.boxLabel ?? t("paths.toolsLabel")}</p>
                    <p className="text-sm font-semibold text-foreground">{x.box}</p>
                  </div>
                  <Button asChild variant="outline" className="w-full bg-transparent group-hover:bg-primary group-hover:text-primary-foreground"><Link href={`${home}/parcours/${PATHS[i].slug}`} aria-label={`${t("paths.cta")} : ${x.title}`}>{t("paths.cta")}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                </div>
                )
              })}
            </div>
          </Container>
        </section>

        <section id="format" className="scroll-mt-20 bg-gradient-to-br from-primary/5 to-chart-2/5 py-20 md:py-32">
          <Container>
            <div className="mb-16 text-center"><h2 className={H2}>{t("format.title")}</h2></div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {list<Figure>("format.items").map(({ value, label, text }) => (
                <div key={label} className="rounded-xl border border-border bg-card p-8 text-center transition-all hover:scale-105 hover:shadow-xl">
                  <div className="mb-3 text-5xl font-bold text-primary md:text-6xl">{value}</div>
                  <div className="mb-2 text-sm font-bold tracking-wide text-foreground">{label}</div>
                  <div className="text-sm text-muted-foreground">{text}</div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section id="employeurs" className="scroll-mt-20 bg-muted/30 py-20 md:py-32">
          <Container>
            <div className="mb-16 text-center"><h2 className={H2}>{t("employers.title")}</h2></div>
            <div className="grid gap-8 md:grid-cols-3">
              {list<Employer>("employers.items").map((x, i) => {
                const Icon = EMPLOYER_ICONS[i]
                return (
                <div key={x.title} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card p-8 transition-all hover:scale-105 hover:shadow-xl">
                  <div className="mb-4 flex items-center gap-3">
                    <Icon className="h-10 w-10 shrink-0 text-primary" />
                    <div><h3 className="text-lg font-bold">{x.title}</h3><div className="text-sm text-muted-foreground">{x.lead}</div></div>
                  </div>
                  <ul className="space-y-2">
                    {x.points.map((l) => <li key={l} className="flex items-start gap-2 text-sm text-muted-foreground"><span className="text-primary">•</span>{l}</li>)}
                  </ul>
                </div>
                )
              })}
            </div>
          </Container>
        </section>

        <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-chart-2/10 to-accent/10 py-20 md:py-32">
          <div className="absolute inset-0 opacity-10"><Image src={atelier} alt="" sizes="100vw" className="h-full w-full object-cover" /></div>
          <Container className="relative z-10">
            <div className="mb-16 text-center"><h2 className={H2}>{t("cta.title")}</h2></div>
            <div className="mx-auto mb-12 grid max-w-4xl gap-6">
              {list<Cta>("cta.items").map((x, i) => {
                const { Icon, href } = ctas[i]
                return (
                <div key={x.title} className="rounded-xl border border-border bg-card p-6 transition-all hover:scale-[1.02] hover:shadow-xl">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg bg-gradient-to-br from-primary/10 to-chart-2/10 p-3"><Icon className="h-6 w-6 text-primary" /></div>
                      <div><div className="text-sm font-bold tracking-wide text-primary">{x.title}</div><div className="text-xs text-muted-foreground">{x.text}</div></div>
                    </div>
                    <Button asChild className={G}><Link href={href}>{x.cta}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
                  </div>
                </div>
                )
              })}
            </div>
            <div className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-8">
              <div className="grid gap-4 md:grid-cols-2">
                {list<string>("cta.reassurances").map((r) => <div key={r} className="flex items-start gap-2 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /><span className="text-muted-foreground">{r}</span></div>)}
              </div>
            </div>
          </Container>
        </section>

        <Newsletter namespace="quebec.newsletter" />
      </div>
    </div>
  )
}
