import type { Metadata } from 'next'
import Link from 'next/link'
import Section from '@/components/site/Section'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { actualites, ACTUALITES_PUBLIEES } from '@/content/actualites'
import Fil from '@/components/site/Fil'
import BlocWhatsApp from '@/components/site/BlocWhatsApp'
import IconeService from '@/components/site/IconeService'
import LigneActualite from '@/components/site/LigneActualite'
import { dateLongue } from '@/lib/dates'
import { canon } from '@/lib/seo'

const L = {
  actualites: { fr: 'Actualités', en: 'News' },
  partager: { fr: 'Partager sur WhatsApp', en: 'Share on WhatsApp' },
  autres: { fr: 'À lire aussi', en: 'Read next' },
  toutes: { fr: 'Toutes les actualités', en: 'All news' },
  attente: { fr: 'Texte intégral : en attente du contenu SIPPEC.', en: 'Full text: awaiting SIPPEC copy.' },
}

export function generateStaticParams() {
  return actualites.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<'/[lang]/actualites/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params
  const a = actualites.find((x) => x.slug === slug)
  if (!hasLocale(lang) || !a) return {}
  return { ...canon(lang, `/actualites/${a.slug}`), title: tr(a.titre, lang), description: tr(a.chapo, lang), openGraph: { siteName: 'SIPPEC', type: 'article', locale: lang === 'fr' ? 'fr_CI' : 'en_GB', images: [a.image] } }
}

export default async function PageActualite({ params }: PageProps<'/[lang]/actualites/[slug]'>) {
  const { lang, slug } = await params
  const a = actualites.find((x) => x.slug === slug)
  if (!hasLocale(lang) || !a || !ACTUALITES_PUBLIEES) notFound()
  const d = await getDictionary(lang)
  const url = `https://www.sippec.ci${chemin(lang, `/actualites/${a.slug}`)}`
  const partage = `https://wa.me/?text=${encodeURIComponent(`${tr(a.titre, lang)} ${url}`)}`
  const autres = actualites.filter((x) => x.slug !== a.slug).slice(0, 3)
  const date = dateLongue(a, lang)

  return (
    <>
      <article className="conteneur pt-8 lg:pt-10 pb-[clamp(72px,9vw,140px)]">
        <Fil label={d.nav.fil} etapes={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { href: chemin(lang, '/actualites'), nom: L.actualites[lang] }, { nom: tr(a.titre, lang) }]} />
        <header className="mt-[clamp(32px,4.5vw,72px)] grille items-end">
          <div className="lg:col-span-9">
            <p className="sur-page">{L.actualites[lang]} · {tr(a.theme, lang)}</p>
            <h1 className="m-0 font-titre font-medium text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.96] tracking-[-0.04em] text-balance">{tr(a.titre, lang)}</h1>
          </div>
          <p className="lg:col-span-3 m-0 max-lg:mt-5 text-[15px] second lg:text-right">
            {tr(a.theme, lang)}
            {date && (
              <>
                <br className="max-lg:hidden" />
                <span className="lg:hidden">, </span>
                <time dateTime={a.date}>{date}</time>
              </>
            )}
          </p>
        </header>
        <div className="entete-page__visuel mt-[clamp(28px,3.5vw,56px)] !h-auto aspect-[16/9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.image} alt="" fetchPriority="high" />
        </div>
        <div className="mt-[clamp(32px,4vw,64px)] grille items-start">
          <div className="lg:col-span-7">
            <p className="chapo m-0 text-[clamp(1.25rem,1.7vw,1.55rem)] max-w-[46ch]">{tr(a.chapo, lang)}</p>
            <p className="mt-6 mb-0 petit second">{L.attente[lang]}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={partage} target="_blank" rel="noopener noreferrer" className="btn btn-plein">
                <IconeService id="whatsapp" className="size-5 text-[#25d366]" />
                {L.partager[lang]}
              </a>
              <Link href={chemin(lang, '/actualites')} className="btn btn-trait">
                {L.toutes[lang]}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 max-lg:mt-12">
            <BlocWhatsApp lang={lang} />
          </div>
        </div>
      </article>

      <Section aria-labelledby="autres" fond="voile" className="bande">
        <div className="conteneur grille items-start">
          <h2 id="autres" className="lg:col-span-3 t-section m-0 text-[clamp(2rem,3.4vw,3.2rem)]">
            {L.autres[lang]}
          </h2>
          <ul className="lg:col-span-9 m-0 p-0 list-none border-t border-encre max-lg:mt-8">
            {autres.map((x) => (
              <LigneActualite key={x.slug} a={x} lang={lang} />
            ))}
          </ul>
        </div>
      </Section>
    </>
  )
}
