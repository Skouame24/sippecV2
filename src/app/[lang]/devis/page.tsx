import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { produits, univers } from '@/content/catalogue'
import { localiser } from '@/content/traductions'
import { contact, indicatifsExport, paysExport } from '@/content/entreprise'
import { COTES } from '@/content/cotes'
import Fil from '@/components/site/Fil'
import FormulaireDevis, { type Rendement } from './FormulaireDevis'
import DevisPrerempli, { type FicheDevis } from './DevisPrerempli'
import { Suspense } from 'react'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'Demander un devis', en: 'Request a quote' },
  intro: {
    fr: 'Nos prix dépendent des quantités, du lieu de livraison et du chantier : décrivez votre besoin, un commercial vous répond sous 24 heures ouvrées.',
    en: 'Our prices depend on quantities, delivery location and project: describe what you need and a sales representative will reply within 24 working hours.',
  },
  etapes: { fr: 'Ce qui se passe ensuite', en: 'What happens next' },
  e1: {
    fr: 'Votre demande arrive à info@sippec.com et part au service Côte d’Ivoire ou au service export.',
    en: 'Your request reaches info@sippec.com and goes to the Côte d’Ivoire or export department.',
  },
  e2: {
    fr: 'Un commercial vous rappelle sous 24 heures ouvrées pour préciser quantités et livraison.',
    en: 'A sales representative calls you back within 24 working hours about quantities and delivery.',
  },
  e3: { fr: 'Vous recevez un devis chiffré, avec les fiches techniques des produits.', en: 'You receive a priced quote, with the data sheets of the products.' },
  direct: { fr: 'Plutôt par téléphone ?', en: 'Prefer the phone?' },
  commercial: { fr: 'Service commercial', en: 'Sales' },
  standard: { fr: 'Standard', en: 'Switchboard' },
  sur: { fr: 'Gratuit · Réponse sous 24 h ouvrées', en: 'Free · Answer within 24 working hours' },
}

export async function generateMetadata({ params }: PageProps<'/[lang]/devis'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/devis'), title: L.titre[lang], description: L.intro[lang] }
}

/** « 6 à 8 m²/kg » (fiche technique) → rendement utilisable pour estimer une quantité */
function rendementDe(slug: string, nom: string): Rendement | undefined {
  const cote = COTES[slug]?.[0]?.fr[0]
  const r = cote?.match(/^(\d+(?:,\d+)?)\s*à\s*(\d+(?:,\d+)?)\s*m²\/(kg|L)$/)
  if (!r) return undefined
  const n = (x: string) => parseFloat(x.replace(',', '.'))
  return { nom, min: n(r[1]), max: n(r[2]), unite: r[3] as 'kg' | 'L' }
}

export default async function Devis({ params }: PageProps<'/[lang]/devis'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  // Pré-remplissage depuis une fiche produit, le configurateur de tubes ou une page métier :
  // l'adresse est lue dans le navigateur (DevisPrerempli), la page reste pré-générée
  const fiches: Record<string, FicheDevis> = Object.fromEntries(
    produits.map((x) => {
      const nom = localiser(x, lang).nom
      const rendement = rendementDe(x.slug, nom)
      return [x.slug, { nom, plasturgie: x.univers === 'plasturgie', ...(rendement ? { rendement } : {}) }]
    }),
  )
  const metiers = Object.fromEntries(univers.map((x) => [x.id, { nom: tr(x.nom, lang), plasturgie: x.id === 'plasturgie' }]))
  const pays = paysExport.map((x) => ({ nom: tr(x, lang), indicatif: indicatifsExport[x.fr] }))

  return (
    <section className="conteneur pt-7 lg:pt-9 pb-[clamp(72px,9vw,140px)]">
      <Fil label={d.nav.fil} etapes={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.titre[lang] }]} />
      <div className="grille items-start mt-[clamp(32px,5vw,80px)]">
        {/* Sur mobile, le formulaire vient juste sous le titre ; les explications et les téléphones passent après */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 max-lg:contents">
          <div className="max-lg:order-1">
            <p className="sur-page">{L.sur[lang]}</p>
            <h1 className="t-page m-0">{L.titre[lang]}</h1>
            <p className="chapo m-0 mt-7">{L.intro[lang]}</p>
          </div>
          <div className="max-lg:order-3 max-lg:mt-16">
            <h2 className="t-titre mt-12 mb-0">{L.etapes[lang]}</h2>
            <ol className="mt-4 m-0 p-0 list-none border-t border-encre">
              {[L.e1, L.e2, L.e3].map((t, i) => (
                <li key={i} className="grid grid-cols-[2.2rem_minmax(0,1fr)] gap-2 py-3.5 border-b border-trait text-[15px]">
                  <span className="num text-[1.4rem] leading-none text-orange-fonce">{i + 1}</span>
                  <span>{t[lang]}</span>
                </li>
              ))}
            </ol>

            <h2 className="t-titre mt-12 mb-0">{L.direct[lang]}</h2>
            <dl className="mt-4 m-0 grid gap-4">
              <div>
                <dt className="text-[13.5px] second">{L.commercial[lang]}</dt>
                <dd className="m-0">
                  <a href={`tel:${contact.commercial.replace(/\s/g, '')}`} className="cible num text-[1.6rem] leading-tight hover:text-orange-fonce">
                    {contact.commercial}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[13.5px] second">{L.standard[lang]}</dt>
                <dd className="m-0">
                  <a href={`tel:${contact.standard.replace(/\s/g, '')}`} className="cible num text-[1.6rem] leading-tight hover:text-orange-fonce">
                    {contact.standard}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 max-lg:order-2 max-lg:mt-10">
          <Suspense fallback={<FormulaireDevis lang={lang} produits="" destinationInitiale="local" pays={pays} />}>
            <DevisPrerempli lang={lang} pays={pays} fiches={fiches} metiers={metiers} />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
