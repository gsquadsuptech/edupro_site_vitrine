import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { QuebecLegalView, legalMetadata } from "@/components/quebec/legal-view"
import { privacy } from "@/content/quebec/legal"
import { isQuebec } from "@/lib/market"

export const metadata: Metadata = isQuebec ? legalMetadata(privacy) : {}

// Page propre à la vitrine Québec.
export default function ConfidentialitePage() {
    if (!isQuebec) notFound()
    return <QuebecLegalView doc={privacy} />
}
