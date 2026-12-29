import type { Metadata } from "next"
import { isQuebec } from "@/lib/market"
import quebecMessages from "@/messages/fr/quebec.json"

// La page est un composant client : son titre vient d'ici. Vitrine Afrique
// inchangee, elle garde les metadonnees du layout parent.
export const metadata: Metadata = isQuebec
    ? { title: quebecMessages.nav.demo, description: quebecMessages.demoRequest.subtitle.enterprise }
    : {}

export default function DemandeDemoLayout({ children }: { children: React.ReactNode }) {
    return children
}
