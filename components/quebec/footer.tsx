import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { QuebecLogo } from "@/components/quebec/logo"

export async function QuebecFooter() {
  const t = await getTranslations("quebec")
  const home = `/${await getLocale()}`

  const columns = [
    {
      title: t("footer.catalogue"),
      links: [
        { href: `${home}#parcours`, label: t("nav.catalogue") },
        { href: `${home}/entreprises`, label: t("nav.format") },
      ],
    },
    {
      title: t("footer.resources"),
      links: [
        { href: `${home}#employeurs`, label: t("nav.law") },
        { href: `${home}/demande-demo?type=institute`, label: t("nav.partners") },
        { href: `${home}/formateurs/candidature`, label: t("nav.trainers") },
      ],
    },
    {
      title: t("footer.company"),
      links: [
        { href: `${home}/a-propos`, label: t("nav.about") },
        { href: `${home}/contact`, label: t("nav.contact") },
        { href: `${home}/mentions-legales`, label: t("nav.legal") },
        { href: `${home}/confidentialite`, label: t("nav.privacy") },
        { href: `${home}/conditions`, label: t("nav.terms") },
      ],
    },
  ]

  const external = (href: string) =>
    function ExternalLink(chunks: React.ReactNode) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
          {chunks}
        </a>
      )
    }

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <QuebecLogo className="mb-4 text-[19px]" />
            <p className="text-sm text-muted-foreground">{t("tagline")}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t("footer.meaning")}</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 text-sm font-semibold">{column.title}</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-foreground">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
            <span>{t("footer.rights", { year: String(new Date().getFullYear()) })}</span>
            <span>{t("footer.location")}</span>
          </div>
          <p className="text-xs">
            {t.rich("footer.recaptcha", {
              privacy: external("https://policies.google.com/privacy"),
              terms: external("https://policies.google.com/terms"),
            })}
          </p>
        </div>
      </div>
    </footer>
  )
}
