"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { QuebecLogo } from "@/components/quebec/logo"

export function QuebecHeader() {
  const t = useTranslations("quebec.nav")
  const locale = useLocale()
  const [open, setOpen] = useState(false)
  const home = `/${locale}`

  const links = [
    { href: home, label: t("home") },
    { href: `${home}#parcours`, label: t("catalogue") },
    { href: `${home}/entreprises`, label: t("enterprises") },
    { href: `${home}#employeurs`, label: t("law") },
    { href: `${home}/a-propos`, label: t("about") },
    { href: `${home}/contact`, label: t("contact") },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href={home} className="shrink-0">
            <QuebecLogo />
          </Link>
          <nav aria-label={t("label")} className="hidden items-center gap-4 lg:flex xl:gap-6">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button asChild size="sm" className="hidden bg-gradient-to-r from-primary to-chart-2 text-primary-foreground hover:opacity-90 md:inline-flex">
            <Link href={`${home}/demande-demo`}>{t("demo")}</Link>
          </Button>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("menu")} aria-expanded={open} aria-controls="menu-mobile" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label={t("menu")} className="border-t border-border bg-background lg:hidden">
          <div className="container flex flex-col py-3">
            {[...links, { href: `${home}/demande-demo`, label: t("demo") }].map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-3 text-sm font-medium">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
