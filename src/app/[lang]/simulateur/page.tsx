import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { cartesChantierDe } from '@/lib/peinture'
import EnTete from '@/components/site/EnTete'
import Section from '@/components/site/Section'
import SimulateurCouleurs from '@/components/site/SimulateurCouleurs'
import GrilleProduits from '@/components/peinture/GrilleProduits'
import BandeDevis from '@/components/site/BandeDevis'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'Simulateur de couleurs', en: 'Colour simulator' },
  intro: {
    fr: 'Choisissez une teinte et une finition, voyez-la sur un mur intérieur ou une façade, puis téléchargez sa fiche. Les teintes affichées sont des exemples, en attendant le nuancier SIPPEC.',
    en: 'Pick a colour and a finish, see it on an interior wall or a façade, then download its card. The colours shown are examples until the SIPPEC colour chart is added.',
  },
  ecran: {
    fr: 'Un écran ne restitue jamais exactement une peinture. Avant un grand chantier, demandez un échantillon : la teinte se juge sur le mur, à la lumière du jour.',
    en: 'A screen never shows a paint exactly. Before a large job, ask for a sample: judge the colour on the wall, in daylight.',
  },
  peintures: { fr: 'Les peintures à teinter', en: 'Paints that can be tinted' },
  peinturesTexte: {
    fr: 'Vinyliques pour les murs, glycérophtaliques pour les boiseries et les métaux, colorant universel pour ajuster une teinte.',
    en: 'Vinyl paints for walls, alkyd paints for woodwork and metal, universal tint to adjust a colour.',
  },
  calculette: { fr: 'Calculer la quantité', en: 'Work out the quantity' },
  sur: { fr: 'Outil gratuit · Teintes SIPPEC', en: 'Free tool · SIPPEC colours' },
  outil: { fr: 'Le simulateur', en: 'The simulator' },
  rendement: { fr: 'Rendement', en: 'Coverage' },
  fiche: { fr: 'Fiche PDF', en: 'PDF sheet' },
  demo: {
    fr: 'Nuancier de démonstration : les teintes, codes et références Pantone SIPPEC sont en attente.',
    en: 'Demonstration palette: SIPPEC colours, codes and Pantone references are pending.',
  },
}

const PEINTURES = ['royal-vinylique-mat', 'royal-vinylique-satine', 'royal-mat-int-ext', 'royal-glycero-brillant', 'champion-glycero-brillant', 'colorant-universel']

export async function generateMetadata({ params }: PageProps<'/[lang]/simulateur'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/simulateur'), title: L.titre[lang], description: L.intro[lang] }
}

export default async function PageSimulateur({ params }: PageProps<'/[lang]/simulateur'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const peintures = cartesChantierDe(PEINTURES, lang)

  return (
    <>
      <EnTete
        fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.titre[lang] }]}
        filLabel={d.nav.fil}
        sur={L.sur[lang]}
        titre={L.titre[lang]}
        intro={L.intro[lang]}
        image="/media/covers/choix-peinture-cover.webp"
        format="cote"
      />
      <section className="conteneur pb-[clamp(72px,9vw,140px)]" aria-label={L.outil[lang]} data-rail={L.outil[lang]} data-ton="clair">
        <div className="pt-[clamp(28px,3vw,44px)]">
          <SimulateurCouleurs lang={lang} />
        </div>
        <div className="mt-6 grid gap-2 max-w-[72ch]">
          <p className="m-0 text-[15px] second">{L.ecran[lang]}</p>
          <p className="m-0 petit second">{L.demo[lang]}</p>
        </div>
      </section>

      {/* ── Les peintures à teinter ─────────────────────────────────── */}
      <Section aria-labelledby="peintures" fond="blanc" className="bande" data-rail={L.peintures[lang]} data-ton="clair">
        <div className="conteneur grille items-start">
          <div className="lg:col-span-3" data-revele="">
            <h2 id="peintures" className="t-section m-0">
              {L.peintures[lang]}
            </h2>
            <p className="mt-5 mb-0 second max-w-[44ch]">{L.peinturesTexte[lang]}</p>
            <Link href={chemin(lang, '/metiers/peinture')} className="btn btn-trait mt-8">
              {lang === 'fr' ? 'Toute la peinture' : 'All paints'}
            </Link>
          </div>
          <div className="lg:col-span-9 max-lg:mt-10 min-w-0">
            <GrilleProduits cartes={peintures.map((c) => ({ ...c, libelle: L.rendement[lang] }))} t={{ fiche: L.fiche[lang] }} />
          </div>
        </div>
      </Section>

      <BandeDevis
        lang={lang}
        secondaire={
          <Link href={chemin(lang, '/calculette')} className="btn btn-trait">
            {L.calculette[lang]}
          </Link>
        }
      />
    </>
  )
}
