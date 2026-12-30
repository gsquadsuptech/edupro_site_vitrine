import type { Metadata } from "next"
import Link from "next/link"
import { AlertTriangle } from "lucide-react"
import { getLocale } from "next-intl/server"
import { Container } from "@/components/marketing/container"
import { LEGAL_DRAFT, type LegalDocument } from "@/content/quebec/legal"

export const legalMetadata = (doc: LegalDocument): Metadata => ({
  title: doc.title,
  description: doc.description,
  ...(LEGAL_DRAFT && { robots: { index: false } }),
})

/** Rend `[[à compléter]]` et `[texte](adresse)` (syntaxe de content/quebec/legal.ts). */
function Text({ children, locale }: { children: string; locale: string }) {
  return children.split(/(\[\[.*?\]\]|\[.*?\]\(.*?\))/).map((part, i) => {
    if (part.startsWith("[[")) {
      return <mark key={i} className="rounded bg-yellow-200 px-1 font-medium text-yellow-950">À compléter : {part.slice(2, -2)}</mark>
    }
    const link = part.match(/^\[(.*?)\]\((.*?)\)$/)
    if (!link) return part
    const className = "font-medium text-primary underline underline-offset-4"
    return link[2].startsWith("/")
      ? <Link key={i} href={`/${locale}${link[2]}`} className={className}>{link[1]}</Link>
      : <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className={className}>{link[1]}</a>
  })
}

export async function QuebecLegalView({ doc }: { doc: LegalDocument }) {
  const locale = await getLocale()
  return (
    <>
      <section className="bg-gradient-to-br from-primary/5 to-chart-2/5 py-12">
        <Container className="text-center">
          <h1 className="mb-3 text-balance text-4xl font-bold md:text-5xl">{doc.title}</h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">{doc.description}</p>
        </Container>
      </section>
      <section className="py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            {LEGAL_DRAFT && (
              <div className="mb-10 flex gap-3 rounded-lg border border-yellow-400 bg-yellow-50 p-4 text-sm text-yellow-950">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p><strong>Brouillon.</strong> Ce texte doit être complété et validé par un avocat avant la mise en ligne.</p>
              </div>
            )}
            <p className="mb-2 text-sm text-muted-foreground"><Text locale={locale}>En vigueur le [[date]]. Dernière mise à jour : [[date]].</Text></p>
            <p className="mb-10 text-lg leading-relaxed">{doc.intro}</p>
            {doc.sections.map((section) => (
              <section key={section.title} className="mb-10">
                <h2 className="mb-4 text-2xl font-bold">{section.title}</h2>
                <div className="space-y-4 leading-relaxed text-muted-foreground">
                  {section.body.map((block, i) => Array.isArray(block) ? (
                    <ul key={i} className="list-disc space-y-2 pl-6">
                      {block.map((item) => <li key={item}><Text locale={locale}>{item}</Text></li>)}
                    </ul>
                  ) : (
                    <p key={i}><Text locale={locale}>{block}</Text></p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
