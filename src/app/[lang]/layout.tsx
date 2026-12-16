import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import localFont from 'next/font/local'
import '../globals.css'
import { hasLocale, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import DefilementDoux from '@/components/site/DefilementDoux'
import Assistant from '@/components/site/Assistant'

// Direction artistique validée le 16/12/2026 : Khand (titres, chiffres, cotes), Switzer (texte), Doto (marquage).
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
    alternates: { languages: { fr: '/fr', en: '/en' } },
    openGraph: { siteName: 'SIPPEC', locale: lang === 'fr' ? 'fr_CI' : 'en_GB', type: 'website' },
    icons: { icon: '/favicon.ico' },
  }
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)

  return (
    <html lang={lang} className={`${khand.variable} ${switzer.variable} ${doto.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh flex flex-col">
        {/* Intro du marquage : décidée avant le premier affichage (arrivée sur l'accueil, une fois par visite, pas en mouvement réduit) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var h=document.documentElement;if(['/fr','/en','/fr/','/en/'].indexOf(location.pathname)<0||sessionStorage.getItem('sippec-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){h.dataset.intro='vu'}else{sessionStorage.setItem('sippec-intro','1')}}catch(e){document.documentElement.dataset.intro='vu'}`,
          }}
        />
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
        <SiteFooter lang={lang} d={d} />
        <Assistant lang={lang} />
        <DefilementDoux />
      </body>
    </html>
  )
}
