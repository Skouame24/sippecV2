import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { produits } from '@/content/catalogue'
import { certifications, contact } from '@/content/entreprise'
import { fichesPourRecherche } from '@/content/fiches'
import { feuillesBrochure } from '@/content/brochure'
import RechercheFiches from '@/components/site/RechercheFiches'
import EnTete from '@/components/site/EnTete'
import Section from '@/components/site/Section'
import Brochure from '@/components/da/Brochure'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'Fiches techniques et certificats', en: 'Data sheets and certificates' },
  fil: { fr: 'Documents', en: 'Documents' },
  pdfFr: { fr: '', en: 'Data sheets are published in French.' },
  intro: {
    fr: 'Les fiches techniques se téléchargent sans inscription ; les certificats sont envoyés sur demande. Les fiches sont celles que reçoivent nos distributeurs.',
    en: 'Data sheets download without sign-up; certificates are sent on request. These are the same sheets our distributors receive.',
  },
  fiches: { fr: 'Les fiches de la gamme', en: 'Data sheets for the range' },
  unites: {
    fr: { produits: ['produit', 'produits'], fiches: ['fiche à télécharger', 'fiches à télécharger'] },
    en: { produits: ['product', 'products'], fiches: ['data sheet to download', 'data sheets to download'] },
  } as Record<Locale, { produits: [string, string]; fiches: [string, string] }>,
  toutes: { fr: 'Toutes', en: 'All' },
  catalogue: { fr: 'Le catalogue, page par page.', en: 'The catalogue, page by page.' },
  catalogueTexte: {
    fr: 'Un extrait du catalogue produits, aux données des fiches techniques. Cliquez sur une page ou utilisez les flèches pour la tourner.',
    en: 'An extract of the product catalogue, with data-sheet figures. Click a page or use the arrow keys to turn it.',
  },
  certificats: { fr: 'Les certificats', en: 'Certificates' },
  certIntro: {
    fr: 'Copie du certificat envoyée sur simple demande, pour vos dossiers d’appel d’offres.',
    en: 'A copy of any certificate is sent on request, for your tender files.',
  },
  delivre: { fr: 'Délivré par', en: 'Issued by' },
  demander: { fr: 'Demander une copie', en: 'Request a copy' },
  prec: { fr: 'Page précédente', en: 'Previous page' },
  sur: { fr: 'Documentation · Téléchargement libre', en: 'Documentation · Free download' },
  railCatalogue: { fr: 'Le catalogue', en: 'The catalogue' },
  suiv: { fr: 'Page suivante', en: 'Next page' },
  livreLabel: { fr: 'Extrait du catalogue, utilisez les flèches gauche et droite', en: 'Catalogue extract, use the left and right arrow keys' },
}

export async function generateMetadata({ params }: PageProps<'/[lang]/documents'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/documents'), title: L.titre[lang], description: L.intro[lang] }
}

export default async function Documents({ params }: PageProps<'/[lang]/documents'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const n = produits.filter((p) => p.fiche.disponible).length

  return (
    <>
      <EnTete fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.fil[lang] }]} filLabel={d.nav.fil} sur={L.sur[lang]} titre={L.titre[lang]} intro={L.intro[lang]} />

      {/* ── Les fiches ──────────────────────────────────────────────── */}
      <section className="conteneur pb-[clamp(72px,9vw,140px)]" aria-labelledby="fiches-titre" data-rail={L.fiches[lang]} data-ton="clair">
        <div className="grille items-start">
          <div className="lg:col-span-3 max-lg:mb-8 lg:sticky lg:top-24">
            <h2 id="fiches-titre" className="t-bloc m-0">
              {L.fiches[lang]}
            </h2>
            <p className="mt-4 mb-0 second">{d.documents.intro.replace('{n}', String(n))}</p>
            {L.pdfFr[lang] && <p className="mt-3 mb-0 text-[14px] second">{L.pdfFr[lang]}</p>}
          </div>
          <div className="lg:col-span-9">
            <RechercheFiches fiches={fichesPourRecherche(lang)} t={d.documents} tous={L.toutes[lang]} unites={L.unites[lang]} />
          </div>
        </div>
      </section>

      {/* ── Le catalogue feuilletable ───────────────────────────────── */}
      <Section fond="voile" className="bande" aria-labelledby="titre-catalogue" data-rail={L.railCatalogue[lang]} data-ton="clair">
        <div className="conteneur grille items-center">
          <div className="lg:col-span-4">
            <h2 id="titre-catalogue" className="t-section m-0 text-[clamp(2.2rem,4vw,4rem)]">
              {L.catalogue[lang]}
            </h2>
            <p className="mt-5 mb-0 second">{L.catalogueTexte[lang]}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 max-lg:mt-10">
            <Brochure
              feuilles={feuillesBrochure(lang)}
              textes={{
                prec: L.prec[lang],
                suiv: L.suiv[lang],
                label: L.livreLabel[lang],
                etapes: lang === 'fr' ? ['Couverture', 'Pages 2 et 3', 'Page 4, dos'] : ['Cover', 'Pages 2 and 3', 'Page 4, back'],
              }}
            />
          </div>
        </div>
      </Section>

      {/* ── Les certificats ─────────────────────────────────────────── */}
      <Section id="certificats" fond="platre" className="bande scroll-mt-24" aria-labelledby="certif-titre" data-rail={L.certificats[lang]} data-ton="clair">
        <div className="conteneur">
        <div className="grille items-end">
          <h2 id="certif-titre" className="t-section m-0 lg:col-span-7">
            {L.certificats[lang]}
          </h2>
          <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.certIntro[lang]}</p>
        </div>
        <ul className="mt-[clamp(32px,4vw,56px)] m-0 p-0 list-none border-t border-encre">
          {certifications.map((c) => (
            <li key={c.nom} data-revele="" className="grid gap-2 py-5 border-b border-trait md:grid-cols-[16rem_minmax(0,1fr)_auto] md:items-baseline md:gap-8">
              <span className="t-bloc">{c.nom}</span>
              <span>
                {tr(c.objet, lang)}
                <span className="block mt-1 text-[14px] second">
                  {L.delivre[lang]} {c.organisme}
                </span>
              </span>
              <a className="cible lien text-[15px] font-semibold" href={`mailto:${contact.email}?subject=${encodeURIComponent(`${L.demander[lang]} : ${c.nom}`)}`}>
                {L.demander[lang]}
              </a>
            </li>
          ))}
        </ul>
      </div>
      </Section>
    </>
  )
}
