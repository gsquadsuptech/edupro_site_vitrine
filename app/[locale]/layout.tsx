import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Poppins } from "next/font/google"; // Import fonts
import "../globals.css";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header/header";
import { StagingBanner } from "@/components/layout/staging-banner";
import { Footer } from "@/components/layout/footer/footer";
import { Toaster } from "@/components/ui/sonner";
import { RecaptchaProvider } from "@/components/marketing/recaptcha-provider";
import { FloatingActions } from "@/components/ui/floating-actions";
import { AuthProvider } from "@/hooks/useAuth";
import { QuebecHeader } from "@/components/quebec/header";
import { QuebecFooter } from "@/components/quebec/footer";
import { isQuebec } from "@/lib/market";
import quebecMessages from "@/messages/fr/quebec.json";

// import { Inter, Poppins } from "next/font/google"; // Import fonts
// import "../globals.css";
// import { NextIntlClientProvider } from 'next-intl';
// ...

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: 'swap',
});

const poppins = Poppins({
    weight: ['300', '400', '500', '600', '700', '800'],
    subsets: ["latin"],
    variable: "--font-poppins",
    display: 'swap',
});

/**
 * `viewportFit: cover` est indispensable pour que `env(safe-area-inset-bottom)`
 * ait une valeur sur les iPhone a encoche : sans lui, la barre d'achat fixe
 * passe sous l'indicateur d'accueil et son bouton devient injoignable.
 */
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
};

export const metadata: Metadata = {
    title: isQuebec ? {
        template: '%s | EduPro Diangal',
        default: quebecMessages.meta.title,
    } : {
        template: '%s | EduPro',
        default: 'EduPro - Plateforme de formation professionnelle adaptée à l\'Afrique. Entreprises, professionnels, formateurs : transformez vos talents. 🇸🇳 🇨🇮 🇰🇪',
    },
    description: isQuebec ? quebecMessages.meta.description : 'Plateforme d\'éducation en ligne pour l\'Afrique',
    manifest: '/icons/site.webmanifest',
    icons: {
        icon: [
            { url: '/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
            { url: '/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' }
        ],
        apple: [
            { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
        ],
        other: [
            {
                rel: 'mask-icon',
                url: '/icons/safari-pinned-tab.svg',
                color: '#4f46e5'
            }
        ]
    },
    other: {
        'apple-mobile-web-app-capable': 'yes',
        'apple-mobile-web-app-status-bar-style': 'default',
        'apple-mobile-web-app-title': 'EduPro',
        'mobile-web-app-capable': 'yes',
        'msapplication-TileColor': '#4f46e5',
        'msapplication-tap-highlight': 'no',
        'format-detection': 'telephone=no',
    }
};

const CLIENT_NAMESPACES = [
    'common', 'landing', 'marketplace', 'enterprises', 'professionals',
    'trainers', 'blog', 'careers', 'about', 'investors',
    ...(isQuebec ? ['quebec'] : []),
];

function pick(source: Record<string, unknown>, keys: string[]) {
    const out: Record<string, unknown> = {};
    for (const k of keys) if (k in source) out[k] = source[k];
    return out as Awaited<ReturnType<typeof getMessages>>;
}

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const resolvedParams = await params;
    const locale = resolvedParams.locale;
    const allMessages = await getMessages();
    // Seuls les namespaces lus par des composants sont envoyés au navigateur.
    // Auparavant TOUS les fichiers (dashboard, admin, courses… jamais utilisés
    // côté vitrine) étaient sérialisés dans le HTML de chaque page : ~100 Ko
    // de JSON à télécharger et parser sur mobile à chaque navigation.
    // Ajouter ici tout nouveau namespace passé à useTranslations().
    const messages = pick(allMessages as Record<string, unknown>, CLIENT_NAMESPACES);

    return (
        <html lang={isQuebec && locale === 'fr' ? 'fr-CA' : locale} suppressHydrationWarning>
            <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
                {/* Charge avant tout le reste, en ES5 : c'est lui qui rapporte les
                    erreurs de chargement des bundles sur les vieux navigateurs. */}
                <Script src="/error-reporter.js" strategy="beforeInteractive" />
                <NextIntlClientProvider messages={messages} locale={locale}>
                    <AuthProvider>
                        <ThemeProvider
                            attribute="class"
                            defaultTheme="light"
                            enableSystem
                            disableTransitionOnChange
                        >
                            <RecaptchaProvider>
                                <div className="flex min-h-screen flex-col">
                                    <StagingBanner />
                                    {isQuebec ? <QuebecHeader /> : <Header />}
                                    <main className="flex-1">{children}</main>
                                    {isQuebec ? <QuebecFooter /> : <Footer />}
                                </div>
                                <Toaster />
                                {/* WhatsApp et robot : numéros et textes de la vitrine Afrique. */}
                                {!isQuebec && <FloatingActions />}
                            </RecaptchaProvider>
                        </ThemeProvider>
                    </AuthProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
