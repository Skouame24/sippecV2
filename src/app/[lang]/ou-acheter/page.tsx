import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { chemin, hasLocale, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { chiffres, contact, paysExport } from '@/content/entreprise'
import { whatsapp } from '@/content/site'
import HeroPhoto from '@/components/site/HeroPhoto'
import { canon } from '@/lib/seo'

/*
  Où acheter (tour du site du 26/12/2026) : le site annonçait plus de 1 000 distributeurs sans dire où les trouver.
  En attendant la liste des points de vente par ville (A-CONFIRMER.md), la page dit comment acheter
  aujourd'hui : chez un distributeur (le service commercial indique le plus proche), en direct sur devis, à l'export.
*/

const milliers = (v: string, lang: Locale) => (lang === 'en' ? v.replace(/(\d)[\s\u00a0\u202f](?=\d{3})/g, '$1,') : v)

const L = {
  titre: { fr: 'Où acheter', en: 'Where to buy' },
  accroche: { fr: 'Trouvez SIPPEC près de chez vous.', en: 'Find SIPPEC near you.' },
  appelerCourt: { fr: 'Appeler', en: 'Call' },
  commercial: { fr: 'Service commercial', en: 'Sales team' },
  fil: { fr: 'Où acheter', en: 'Where to buy' },
  sur: { fr: 'Réseau de distribution', en: 'Dealer network' },
  intro: {
    fr: (n: string) => `Plus de ${n} distributeurs vendent les produits SIPPEC en Côte d’Ivoire. Pour un chantier ou de grandes quantités, achetez en direct, sur devis.`,
    en: (n: string) => `More than ${n} dealers sell SIPPEC products in Côte d’Ivoire. For a job site or large quantities, buy direct, on a quote.`,
  },
  distributeurTitre: { fr: 'Chez un distributeur', en: 'From a dealer' },
  distributeurTexte: {
    fr: 'Quincailleries et négoces de matériaux. Donnez votre ville ou votre quartier au service commercial : il vous indique le point de vente le plus proche et ce qu’il a en stock.',
    en: 'Hardware stores and builders’ merchants. Give our sales team your town or district: they will tell you the nearest outlet and what it has in stock.',
  },
  appeler: { fr: 'Appeler le service commercial', en: 'Call the sales team' },
  whatsapp: { fr: 'Demander sur WhatsApp', en: 'Ask on WhatsApp' },
  waMessage: { fr: 'Bonjour SIPPEC, je cherche un point de vente près de : ', en: 'Hello SIPPEC, I am looking for an outlet near: ' },
  ecrire: { fr: 'Écrire au service commercial', en: 'Write to the sales team' },
  directTitre: { fr: 'En direct, sur devis', en: 'Direct, on a quote' },
  directTexte: {
    fr: 'Entreprises, promoteurs et grands chantiers : décrivez votre besoin, un commercial vous répond sous 24 heures ouvrées avec les quantités, les délais et la livraison.',
    en: 'Contractors, developers and large sites: describe what you need, a sales rep answers within 24 working hours with quantities, lead times and delivery.',
  },
  devis: { fr: 'Demander un devis', en: 'Request a quote' },
  exportTitre: { fr: 'À l’export', en: 'For export' },
  exportTexte: {
    fr: (pays: string) => `SIPPEC livre aussi ${pays}. Le service export organise le transport et les documents.`,
    en: (pays: string) => `SIPPEC also delivers to ${pays}. The export team arranges transport and paperwork.`,
  },
  exportLien: { fr: 'Contacter le service export', en: 'Contact the export team' },
  devenirTitre: { fr: 'Vous voulez vendre les produits SIPPEC ?', en: 'Want to sell SIPPEC products?' },
  devenirTexte: {
    fr: 'Quincaillerie, négoce de matériaux ou entreprise du bâtiment : présentez votre activité, le service commercial vous rappelle.',
    en: 'Hardware store, builders’ merchant or contractor: tell us about your business and our sales team will call you back.',
  },
  devenir: { fr: 'Devenir distributeur', en: 'Become a dealer' },
  bientot: {
    fr: 'La carte des points de vente, ville par ville, est en préparation.',
    en: 'A town-by-town map of outlets is being prepared.',
  },
}

export async function generateMetadata({ params }: PageProps<'/[lang]/ou-acheter'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/ou-acheter'), title: L.titre[lang], description: L.intro[lang](milliers(chiffres.distributeurs, lang)) }
}

export default async function PageOuAcheter({ params }: PageProps<'/[lang]/ou-acheter'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const tel = contact.commercial.replace(/\s/g, '')
  const wa = whatsapp.numero ? `https://wa.me/${whatsapp.numero}?text=${encodeURIComponent(L.waMessage[lang])}` : null
  const noms = paysExport.map((p) => tr(p, lang))
  const pays = noms.length > 1 ? `${noms.slice(0, -1).join(', ')} ${lang === 'fr' ? 'et' : 'and'} ${noms[noms.length - 1]}` : noms.join('')

  return (
    <>
      <HeroPhoto
        variante="coupe"
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.fil[lang] }]}
        filLabel={d.nav.fil}
        sur={L.sur[lang]}
        titre={L.accroche[lang]}
        texte={L.intro[lang](milliers(chiffres.distributeurs, lang))}
        image="/media/pages/presentation/sippec-camion-livraison.jpg"
        cadrage="78% 50%"
        actions={
          <>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn h-cine-btn">
                {L.whatsapp[lang]}
              </a>
            )}
            <a href={`tel:${tel}`} className="btn h-cine-btn-trait">
              {L.appelerCourt[lang]}
            </a>
          </>
        }
        note={
          <>
            {L.commercial[lang]} <b className="num">{contact.commercial}</b>
          </>
        }
      />

      <section className="conteneur pb-[clamp(56px,7vw,104px)]" data-ton="clair" aria-label={L.titre[lang]}>
        <ul className="m-0 p-0 list-none grid gap-[var(--gouttiere)] lg:grid-cols-3">
          <li className="border-t border-encre pt-6">
            <h2 className="t-bloc m-0">{L.distributeurTitre[lang]}</h2>
            <p className="mt-4 mb-0 text-[16px] leading-relaxed max-w-[48ch]">{L.distributeurTexte[lang]}</p>
            <p className="mt-5 mb-0 text-[15px]">
              <span className="num">{contact.commercial}</span>
              {' · '}
              <Link href={chemin(lang, '/contact#formulaire')} className="lien">
                {L.ecrire[lang]}
              </Link>
            </p>
            <p className="mt-3 mb-0 text-[14px] second">{L.bientot[lang]}</p>
          </li>
          <li className="border-t border-encre pt-6">
            <h2 className="t-bloc m-0">{L.directTitre[lang]}</h2>
            <p className="mt-4 mb-0 text-[16px] leading-relaxed max-w-[48ch]">{L.directTexte[lang]}</p>
            <div className="mt-6">
              <Link href={chemin(lang, '/devis')} className="btn">
                {L.devis[lang]}
              </Link>
            </div>
          </li>
          <li className="border-t border-encre pt-6">
            <h2 className="t-bloc m-0">{L.exportTitre[lang]}</h2>
            <p className="mt-4 mb-0 text-[16px] leading-relaxed max-w-[48ch]">{L.exportTexte[lang](pays)}</p>
            <div className="mt-6">
              <Link href={chemin(lang, '/contact#export')} className="btn btn-trait">
                {L.exportLien[lang]}
              </Link>
            </div>
          </li>
        </ul>
      </section>

      <section className="bg-platre" data-ton="clair" aria-labelledby="devenir-titre">
        <div className="conteneur py-[clamp(48px,6vw,88px)] grille items-end gap-y-6">
          <div className="lg:col-span-7">
            <h2 id="devenir-titre" className="t-section m-0">
              {L.devenirTitre[lang]}
            </h2>
            <p className="mt-4 mb-0 chapo max-w-[56ch]">{L.devenirTexte[lang]}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <Link href={chemin(lang, '/contact#distributeur')} className="btn">
              {L.devenir[lang]}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
