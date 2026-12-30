import { ContactHeroSection } from "@/components/sections/contact/hero-section"
import { ContactForm } from "@/components/sections/contact/contact-form"
import { ContactInfo } from "@/components/sections/contact/contact-info"
import { QuebecContactView } from "@/components/quebec/contact-view"
import { isQuebec } from "@/lib/market"
import quebecMessages from "@/messages/fr/quebec.json"
import type { Metadata } from "next"
import { Container } from "@/components/marketing/layout/container"

export const metadata: Metadata = isQuebec ? quebecMessages.contactPage.meta : {
    title: "Contact | Edupro",
    description: "Contactez l'équipe Edupro pour vos besoins en formation professionnelle.",
}

export default function ContactPage() {
    if (isQuebec) return <QuebecContactView />

    return (
        <>
            <ContactHeroSection />
            <section className="py-20 md:py-32">
                <Container>
                    <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
                        <ContactInfo />
                        <ContactForm />
                    </div>
                </Container>
            </section>
        </>
    )
}
