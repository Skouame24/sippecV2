import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { destinations } from '@/content/solutions'
import { produits } from '@/content/catalogue'
import { donneesTrouver, nomsMetiers, TEXTES_TROUVER, IMAGE_DESTINATION, TEXTE_DESTINATION } from '@/lib/vues'
import EnTeteCompact from '@/components/site/EnTeteCompact'
import Section from '@/components/site/Section'
import Trouver from '@/components/site/Trouver'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'Je choisis mon produit', en: 'Find my product' },
  intro: {
    fr: 'Trois questions sur votre chantier : où, sur quel ouvrage, pour quel usage. Vous obtenez les produits SIPPEC qui conviennent, avec leur fiche technique.',
    en: 'Three questions about your project: where, on what, and what for. You get the SIPPEC products that fit, with their data sheets.',
  },
  parcourir: { fr: 'Vous préférez tout parcourir ?', en: 'Rather browse everything?' },
  catalogue: { fr: 'Le catalogue complet', en: 'The full catalogue' },
  catalogueTexte: { fr: 'Tous les produits, filtrés par métier et par usage.', en: 'Every product, filtered by business line and use.' },
  produits: { fr: 'produits', en: 'products' },
  sur: { fr: 'Trois questions · Les bons produits', en: 'Three questions · The right products' },
  questions: { fr: 'Les questions', en: 'Questions' },
}

export async function generateMetadata({ params }: PageProps<'/[lang]/trouver'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/trouver'), title: L.titre[lang], description: L.intro[lang] }
}

export default async function PageTrouver({ params }: PageProps<'/[lang]/trouver'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)

  return (
    <>
      {/* Titre réduit : l'outil dès le premier écran (26/12/2026) */}
      <EnTeteCompact fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.titre[lang] }]} filLabel={d.nav.fil} sur={L.sur[lang]} titre={L.titre[lang]} intro={L.intro[lang]} />

      <section className="conteneur pb-[clamp(72px,9vw,140px)]" aria-label={L.questions[lang]} data-rail={L.questions[lang]} data-ton="clair">
        <Trouver destinations={donneesTrouver(lang)} metiers={nomsMetiers(lang)} textes={TEXTES_TROUVER[lang]} devisHref={chemin(lang, '/devis')} />
      </section>

      {/* ── Parcourir : les deux destinations et le catalogue ───────── */}
      <Section fond="voile" className="bande" aria-labelledby="parcourir" data-rail={L.parcourir[lang]} data-ton="clair">
        <div className="conteneur">
          <h2 id="parcourir" className="t-section m-0">
            {L.parcourir[lang]}
          </h2>
          <ul className="mt-[clamp(32px,4vw,56px)] m-0 p-0 list-none grille gap-y-10">
            {destinations.map((x) => (
              <li key={x.id} className="lg:col-span-4" data-revele="">
                <Link href={chemin(lang, `/solutions/${x.id}`)} className="group block">
                  <span className="block relative aspect-[4/3] overflow-hidden bg-platre">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={IMAGE_DESTINATION[x.id]}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-rigide)] group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="block mt-4 pb-4 t-bloc border-b border-trait transition-colors group-hover:border-encre">{tr(x.titre, lang)}</span>
                  <span className="block mt-3 second">{TEXTE_DESTINATION[x.id][lang]}</span>
                </Link>
              </li>
            ))}
            <li className="lg:col-span-4" data-revele="" style={{ ['--i' as string]: 2 }}>
              <Link href={chemin(lang, '/produits')} className="group flex flex-col h-full min-h-[16rem] justify-between bg-encre text-platre rounded-[2px] p-[clamp(24px,2.6vw,40px)]">
                <span className="flex items-baseline gap-3">
                  <span className="num text-[clamp(4rem,7vw,7rem)] leading-[0.8]">{produits.length}</span>
                  <span className="text-[15px] text-platre/75">{L.produits[lang]}</span>
                </span>
                <span>
                  <span className="block t-bloc underline decoration-1 decoration-platre/40 underline-offset-[0.18em] group-hover:decoration-orange group-hover:decoration-2">
                    {L.catalogue[lang]}
                  </span>
                  <span className="block mt-3 text-platre/75">{L.catalogueTexte[lang]}</span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </Section>

    </>
  )
}
