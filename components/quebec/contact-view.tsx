import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { Building2, GraduationCap, Mail } from "lucide-react"
import { Container } from "@/components/marketing/container"
import { ContactForm } from "@/components/sections/contact/contact-form"
import { RichText } from "@/components/quebec/rich-text"
import { EMAIL } from "@/content/quebec/legal"

export async function QuebecContactView() {
  const t = await getTranslations("quebec.contactPage")
  const locale = await getLocale()
  const shortcuts = [
    { Icon: Building2, href: `/${locale}/demande-demo`, key: "demo" },
    { Icon: GraduationCap, href: `/${locale}/formateurs/candidature`, key: "trainers" },
  ]
  const card = "flex items-start gap-4 rounded-xl border border-border bg-muted/50 p-6"
  const icon = "rounded-lg bg-primary/10 p-3 text-primary"

  return (
    <>
      <section className="bg-gradient-to-br from-primary/5 to-chart-2/5 py-12">
        <Container className="text-center">
          <h1 className="mb-3 text-balance text-4xl font-bold md:text-5xl">{t("title")}</h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">{t("subtitle")}</p>
        </Container>
      </section>
      <section className="py-12 md:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
            <div className="space-y-6">
              <div className={card}>
                <span className={icon}><Mail className="h-6 w-6" /></span>
                <div>
                  <h2 className="font-semibold">{t("email.title")}</h2>
                  <p className="my-1 text-sm text-muted-foreground">{t("email.text")}</p>
                  <p className="text-sm"><RichText locale={locale}>{EMAIL}</RichText></p>
                </div>
              </div>
              {shortcuts.map(({ Icon, href, key }) => (
                <div key={key} className={card}>
                  <span className={icon}><Icon className="h-6 w-6" /></span>
                  <div>
                    <h2 className="font-semibold">{t(`${key}.title`)}</h2>
                    <p className="my-1 text-sm text-muted-foreground">{t(`${key}.text`)}</p>
                    <Link href={href} className="text-sm font-medium text-primary underline underline-offset-4">{t(`${key}.link`)}</Link>
                  </div>
                </div>
              ))}
            </div>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  )
}
