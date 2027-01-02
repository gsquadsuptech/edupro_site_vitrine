import Image from "next/image"
import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { ArrowRight, Briefcase, FileCheck, Handshake } from "lucide-react"
import { Container } from "@/components/marketing/container"
import { Button } from "@/components/ui/button"
import { RichText } from "@/components/quebec/rich-text"
import equipe from "@/assets/images/quebec/equipe.jpg"

type Item = { title: string; text: string }

const H2 = "mb-4 text-balance text-3xl font-bold md:text-4xl"
const PRINCIPLE_ICONS = [Briefcase, Handshake, FileCheck]

export async function QuebecAboutView() {
  const t = await getTranslations("quebec.aboutPage")
  const nav = await getTranslations("quebec.nav")
  const list = (key: string) => t.raw(key) as Item[]
  const locale = await getLocale()

  return (
    <>
      <section className="bg-gradient-to-br from-primary/5 to-chart-2/5 py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="mb-6 text-balance text-4xl font-bold leading-tight md:text-5xl">{t("title")}</h1>
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">{t("subtitle")}</p>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={equipe} alt={t("imageAlt")} priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-10">
            {list("story").map((x) => (
              <div key={x.title}>
                <h2 className="mb-3 text-2xl font-bold">{x.title}</h2>
                <p className="text-lg leading-relaxed text-muted-foreground"><RichText locale={locale}>{x.text}</RichText></p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <Container>
          <div className="mb-12 text-center"><h2 className={H2}>{t("principlesTitle")}</h2></div>
          <div className="grid gap-8 md:grid-cols-3">
            {list("principles").map((x, i) => {
              const Icon = PRINCIPLE_ICONS[i]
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

      <section className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>{t("ctaTitle")}</h2>
            <p className="mb-8 text-pretty text-lg text-muted-foreground">{t("ctaText")}</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-chart-2 text-primary-foreground hover:opacity-90"><Link href={`/${locale}/demande-demo`}>{nav("demo")}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link href={`/${locale}/contact`}>{t("contact")}</Link></Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
