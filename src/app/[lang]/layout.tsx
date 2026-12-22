import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import localFont from 'next/font/local'
import '../globals.css'
import { hasLocale, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import DefilementDoux from '@/components/site/DefilementDoux'
import AncreInitiale from '@/components/site/AncreInitiale'
import TransitionPage from '@/components/site/TransitionPage'
import Assistant from '@/components/site/Assistant'
import ContactFlottant from '@/components/vitrine/ContactFlottant'

// Refonte du 19/12/2026 : Geomanist, la police des brochures et du site sippec.ci (licence web à confirmer, A-CONFIRMER.md).
const geomanist = localFont({
  src: [
    { path: '../../fonts/Geomanist-Light.otf', weight: '300' },
    { path: '../../fonts/Geomanist-Book.otf', weight: '400' },
    { path: '../../fonts/Geomanist-Regular.otf', weight: '450 500' },
    { path: '../../fonts/Geomanist-Medium.otf', weight: '600 800' },
    { path: '../../fonts/Geomanist-Black.otf', weight: '900' },
  ],
  variable: '--font-geomanist',
  display: 'swap',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
})
// Polices de la direction du 16/12/2026, gardées pour les composants qui les emploient encore : Khand, Switzer, Doto (marquage).
// Khand et Switzer : Fontshare, licence ITF Free Font ; Doto : Google Fonts, licence OFL. Fichiers servis par le site.
const khand = localFont({
  src: [
    { path: '../../fonts/Khand-500.woff2', weight: '500' },
    { path: '../../fonts/Khand-600.woff2', weight: '600' },
    { path: '../../fonts/Khand-700.woff2', weight: '700' },
  ],
  variable: '--font-khand',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
})
const switzer = localFont({
  src: [
    { path: '../../fonts/Switzer-400.woff2', weight: '400' },
    { path: '../../fonts/Switzer-500.woff2', weight: '500' },
    { path: '../../fonts/Switzer-600.woff2', weight: '600' },
  ],
  variable: '--font-switzer',
  display: 'swap',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
})
const doto = localFont({
  src: [{ path: '../../fonts/Doto-latin.woff2', weight: '700 900' }],
  variable: '--font-doto',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
})

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const d = await getDictionary(lang)
  return {
    metadataBase: new URL('https://www.sippec.ci'),
    title: { default: d.meta.titre, template: '%s | SIPPEC' },
    description: d.meta.description,
    // Les versions FR et EN de chaque page sont déclarées dans le plan du site (sitemap.ts) :
    // ici, elles auraient renvoyé toutes les pages vers l'accueil.
    openGraph: {
      siteName: 'SIPPEC',
      locale: lang === 'fr' ? 'fr_CI' : 'en_GB',
      type: 'website',
      images: [{ url: `/media/og-${lang}.jpg`, width: 1200, height: 630, alt: d.meta.titre }],
    },
    twitter: { card: 'summary_large_image' },
    icons: { icon: '/favicon.ico' },
  }
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)

  return (
    <html lang={lang} className={`${geomanist.variable} ${khand.variable} ${switzer.variable} ${doto.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 btn btn-plein"
        >
          {d.nav.contenu}
        </a>
        <SiteHeader lang={lang} d={d} />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <TransitionPage />
        <SiteFooter lang={lang} d={d} />
        <Assistant lang={lang} />
        <ContactFlottant lang={lang} />
        <AncreInitiale />
        <DefilementDoux />
      </body>
    </html>
  )
}
