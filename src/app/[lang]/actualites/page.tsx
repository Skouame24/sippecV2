import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { actualites, ACTUALITES_PUBLIEES } from '@/content/actualites'
import { dateLongue } from '@/lib/dates'
import { whatsapp } from '@/content/site'
import EnTete from '@/components/site/EnTete'
import Section from '@/components/site/Section'
import BlocWhatsApp from '@/components/site/BlocWhatsApp'
import LigneActualite from '@/components/site/LigneActualite'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'Actualités', en: 'News' },
  intro: {
    fr: 'Salons, chantiers, conseils techniques et nouveaux produits : les nouvelles du complexe, aussi relayées sur la chaîne WhatsApp SIPPEC.',
    en: 'Trade fairs, projects, technical advice and new products: news from the complex, also shared on the SIPPEC WhatsApp channel.',
  },
  suivre: { fr: 'Suivre sur WhatsApp', en: 'Follow on WhatsApp' },
  lire: { fr: 'Lire l’article', en: 'Read the article' },
  precedentes: { fr: 'Les précédentes', en: 'Earlier news' },
  sur: { fr: 'Le journal du complexe · Yopougon', en: 'News from the complex · Yopougon' },
  une: { fr: 'À la une', en: 'Top story' },
}

export async function generateMetadata({ params }: PageProps<'/[lang]/actualites'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/actualites'), title: L.titre[lang], description: L.intro[lang] }
}

export default async function PageActualites({ params }: PageProps<'/[lang]/actualites'>) {
  const { lang } = await params
  if (!hasLocale(lang) || !ACTUALITES_PUBLIEES) notFound()
  const d = await getDictionary(lang)
  const [une, ...autres] = actualites
  const date = dateLongue(une, lang)

  return (
    <>
      <EnTete
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.titre[lang] }]}
        filLabel={d.nav.fil}
        sur={L.sur[lang]}
        titre={L.titre[lang]}
        intro={L.intro[lang]}
        actions={
          // Lien de la chaîne WhatsApp à fournir par SIPPEC : pas de bouton vers une adresse générique
          whatsapp.aConfirmer ? undefined : (
            <a href={whatsapp.chaine} target="_blank" rel="noopener noreferrer" className="btn btn-plein">
              {L.suivre[lang]}
            </a>
          )
        }
      />

      {/* ── À la une ─────────────────────────────────────────────────── */}
      <section className="conteneur py-[clamp(48px,6vw,96px)]" aria-label={L.une[lang]} data-rail={L.une[lang]} data-ton="clair">
        <p className="sur-page">{L.une[lang]}</p>
        <Link href={chemin(lang, `/actualites/${une.slug}`)} className="group grille items-end" data-revele="">
          <span className="lg:col-span-7 relative block aspect-[16/10] overflow-hidden rounded-[18px] bg-voile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={une.image}
              alt=""
              className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-rigide)] group-hover:scale-[1.02]"
            />
          </span>
          <span className="lg:col-span-5 block max-lg:mt-6">
            <span className="block text-[14px] second">
              {tr(une.theme, lang)}
              {date && (
                <>
                  , <time dateTime={une.date}>{date}</time>
                </>
              )}
            </span>
            <span className="block mt-3 font-titre font-semibold text-[clamp(2rem,3.4vw,3.4rem)] leading-[0.95] text-balance">{tr(une.titre, lang)}</span>
            <span className="block mt-5 second max-w-[48ch]">{tr(une.chapo, lang)}</span>
            <span className="inline-block mt-6 font-semibold underline decoration-1 decoration-encre/35 underline-offset-[0.22em] group-hover:decoration-orange group-hover:decoration-2">
              {L.lire[lang]}
            </span>
          </span>
        </Link>
      </section>

      {/* ── Les précédentes, en index ───────────────────────────────── */}
      <Section aria-labelledby="precedentes" fond="blanc" className="bande" data-rail={L.precedentes[lang]} data-ton="clair">
        <div className="conteneur">
        <div className="grille items-start">
          <div className="lg:col-span-8">
            <h2 id="precedentes" className="t-bloc m-0 pb-4 border-b border-encre">
              {L.precedentes[lang]}
            </h2>
            <ul className="m-0 p-0 list-none">
              {autres.map((a) => (
                <LigneActualite key={a.slug} a={a} lang={lang} />
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 max-lg:mt-12 lg:sticky lg:top-24">
            <BlocWhatsApp lang={lang} />
          </div>
        </div>
      </div>
      </Section>
    </>
  )
}
