import Link from "next/link"

/** Rend `[[à compléter]]` (surligné) et `[texte](adresse)` dans les textes de la vitrine Québec. */
export function RichText({ children, locale }: { children: string; locale: string }) {
  return children.split(/(\[\[.*?\]\]|\[.*?\]\(.*?\))/).map((part, i) => {
    if (part.startsWith("[[")) {
      return <mark key={i} className="rounded bg-yellow-200 px-1 font-medium text-yellow-950">À compléter : {part.slice(2, -2)}</mark>
    }
    const link = part.match(/^\[(.*?)\]\((.*?)\)$/)
    if (!link) return part
    const [, label, href] = link
    const className = "font-medium text-primary underline underline-offset-4"
    if (href.startsWith("/")) return <Link key={i} href={`/${locale}${href}`} className={className}>{label}</Link>
    if (href.startsWith("mailto:")) return <a key={i} href={href} className={className}>{label}</a>
    return <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>
  })
}
