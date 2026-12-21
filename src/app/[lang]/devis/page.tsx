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
  return { title: L.titre[lang], description: L.intro[lang] }
}

/** « 6 à 8 m²/kg » (fiche technique) → rendement utilisable pour estimer une quantité */
function rendementDe(slug: string, nom: string): Rendement | undefined {
  const cote = COTES[slug]?.[0]?.fr[0]
  const r = cote?.match(/^(\d+(?:,\d+)?)\s*à\s*(\d+(?:,\d+)?)\s*m²\/(kg|L)$/)
  if (!r) return undefined
  const n = (x: string) => parseFloat(x.replace(',', '.'))
  return { nom, min: n(r[1]), max: n(r[2]), unite: r[3] as 'kg' | 'L' }
}

export default async function Devis({ params, searchParams }: PageProps<'/[lang]/devis'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const sp = await searchParams
  const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''

  // Pré-remplissage depuis une fiche produit, le configurateur de tubes ou une page métier
  const p = produits.find((x) => x.slug === un(sp.produit))
  const u = univers.find((x) => x.id === un(sp.metier))
  const detail = un(sp.detail).slice(0, 80)
  const nomProduit = p ? localiser(p, lang).nom : ''
  const prerempli = p ? [nomProduit, detail].filter(Boolean).join(', ') : u ? tr(u.nom, lang) : ''
  const rendement = p ? rendementDe(p.slug, nomProduit) : undefined

  return (
    <section className="conteneur pt-7 lg:pt-9 pb-[clamp(72px,9vw,140px)]">
      <Fil label={d.nav.fil} etapes={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.titre[lang] }]} />
      <div className="grille items-start mt-[clamp(32px,5vw,80px)]">
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <p className="sur-page">{L.sur[lang]}</p>
          <h1 className="t-page m-0">{L.titre[lang]}</h1>
          <p className="chapo m-0 mt-7">{L.intro[lang]}</p>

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
        <div className="lg:col-span-7 lg:col-start-6 max-lg:mt-14">
          <FormulaireDevis
            lang={lang}
            produits={prerempli}
            destinationInitiale={un(sp.destination) === 'export' ? 'export' : 'local'}
            pays={paysExport.map((x) => ({ nom: tr(x, lang), indicatif: indicatifsExport[x.fr] }))}
            rendement={rendement}
            surfaceUtile={p ? p.univers !== 'plasturgie' : u ? u.id !== 'plasturgie' : true}
          />
        </div>
      </div>
    </section>
  )
}
