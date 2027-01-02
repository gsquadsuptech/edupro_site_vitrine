import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"

/** Avis sous les formulaires de la vitrine Québec (Loi 25, article 8). */
export function PrivacyNote() {
  const t = useTranslations("quebec")
  const locale = useLocale()
  return (
    <p className="text-xs text-muted-foreground">
      {t.rich("privacyNote", {
        link: (chunks) => <Link href={`/${locale}/confidentialite`} className="underline hover:text-foreground">{chunks}</Link>,
      })}
    </p>
  )
}
