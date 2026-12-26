import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { cartesChantierDe } from '@/lib/peinture'
import EnTeteCompact from '@/components/site/EnTeteCompact'
import Section from '@/components/site/Section'
import CalculPeinture from '@/components/site/CalculPeinture'
import GrilleProduits from '@/components/peinture/GrilleProduits'
import BandeDevis from '@/components/site/BandeDevis'
import { canon } from '@/lib/seo'

const L = {
  titre: { fr: 'Calculette peinture', en: 'Paint calculator' },
  intro: {
    fr: 'Entrez la surface de vos murs : la calculette donne la quantité de peinture, de fixateur et d’enduit, et les seaux à prévoir.',
    en: 'Enter the area of your walls: the calculator gives the amount of paint, primer and filler, and the buckets you need.',
  },
  systeme: { fr: 'Un mur réussi, en trois couches', en: 'A good wall, in three layers' },
  systemeTexte: {
    fr: 'Fixer le support, le reboucher et le lisser, puis peindre : c’est le système que la calculette applique quand vous cochez la préparation.',
    en: 'Seal the surface, fill and smooth it, then paint: that is the system the calculator applies when you tick surface preparation.',
  },
  etapes: [
    { fr: 'Fixer le support', en: 'Seal the surface' },
    { fr: 'Reboucher et lisser', en: 'Fill and smooth' },
    { fr: 'Peindre', en: 'Paint' },
  ],
  conseil: { fr: 'Un doute sur votre support ?', en: 'Unsure about your surface?' },
  conseilTexte: {
    fr: 'Un mur neuf, ancien, humide ou farineux ne se traite pas de la même façon. Le service commercial vous conseille gratuitement.',
    en: 'New, old, damp or powdery walls are not treated the same way. Our sales team will advise you free of charge.',
  },
  simulateur: { fr: 'Essayer une couleur', en: 'Try a colour' },
  sur: { fr: 'Outil gratuit · Peintures SIPPEC', en: 'Free tool · SIPPEC paints' },
  outil: { fr: 'Le calcul', en: 'The calculation' },
  rendement: { fr: 'Rendement', en: 'Coverage' },
  fiche: { fr: 'Fiche PDF', en: 'PDF sheet' },
  systemeSur: { fr: 'Le système SIPPEC', en: 'The SIPPEC system' },
}

const SYSTEME = ['fixoprim', 'enduit-pate-77', 'royal-vinylique-mat']

export async function generateMetadata({ params }: PageProps<'/[lang]/calculette'>): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  return { ...canon(lang, '/calculette'), title: L.titre[lang], description: L.intro[lang] }
}

export default async function PageCalculette({ params }: PageProps<'/[lang]/calculette'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const d = await getDictionary(lang)
  const systeme = cartesChantierDe(SYSTEME, lang)

  return (
    <>
      {/* Titre réduit : l'outil dès le premier écran (26/12/2026) */}
      <EnTeteCompact fil={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: L.titre[lang] }]} filLabel={d.nav.fil} sur={L.sur[lang]} titre={L.titre[lang]} intro={L.intro[lang]} />
      {/* Pas de photo d'en-tête : l'outil commence dès le premier écran, téléphone compris */}
      <section className="conteneur pb-[clamp(72px,9vw,140px)]" aria-label={L.outil[lang]} data-rail={L.outil[lang]} data-ton="clair">
        <div className="pt-[clamp(28px,3vw,44px)]">
          <CalculPeinture lang={lang} devis={chemin(lang, '/devis')} />
        </div>
      </section>

      {/* ── Le système appliqué par la calculette ───────────────────── */}
      <Section aria-labelledby="systeme" fond="blanc" className="bande" data-rail={L.systemeSur[lang]} data-ton="clair">
        <div className="conteneur grille items-start">
          <div className="lg:col-span-4" data-revele="">
            <p className="sur-page">{L.systemeSur[lang]}</p>
            <h2 id="systeme" className="t-section m-0">
              {L.systeme[lang]}
            </h2>
            <p className="mt-5 mb-0 second max-w-[44ch]">{L.systemeTexte[lang]}</p>
          </div>
          <div className="lg:col-span-8 lg:col-start-5 max-lg:mt-10">
            <GrilleProduits
              cartes={systeme.map((c, i) => ({ ...c, libelle: L.rendement[lang], etape: L.etapes[i]?.[lang], numero: i + 1 }))}
              t={{ fiche: L.fiche[lang] }}
            />
          </div>
        </div>
      </Section>

      <BandeDevis
        lang={lang}
        titre={L.conseil[lang]}
        texte={L.conseilTexte[lang]}
        secondaire={
          <Link href={chemin(lang, '/simulateur')} className="btn btn-trait">
            {L.simulateur[lang]}
          </Link>
        }
      />
    </>
  )
}
