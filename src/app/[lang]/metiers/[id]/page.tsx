import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { univers, produits, famillesDunUnivers, type UniversId } from '@/content/catalogue'
import { FAMILLES } from '@/content/traductions'
import { solutions, destinations } from '@/content/solutions'
import { services } from '@/content/site'
import { MUR, couchesMur } from '@/content/mur'
import { ancre, articleSpecimen, produitsCotes } from '@/lib/vues'
import ListeProduits from '@/components/site/ListeProduits'
import Fil from '@/components/site/Fil'
import ConfigurateurTube from '@/components/site/ConfigurateurTube'
import IconeService from '@/components/site/IconeService'
import HeroUnivers from '@/components/da/HeroUnivers'
import Cuve360 from '@/components/da/Cuve360'
import MurEclate from '@/components/da/MurEclate'
import Specimen from '@/components/da/Specimen'
import Section from '@/components/site/Section'

/** Nom de marque → logo découpé du mur de marques */
const LOGOS: Record<string, string> = {
  Royal: 'royal',
  Champion: 'champion',
  Prince: 'prince',
  Star: 'star',
  Fixoprim: 'fixoprim',
  Graffiato: 'graffiato',
  Granipro: 'granipro',
  Marmorex: 'marmorex',
  Isoplast: 'isoplast',
  P77: 'enduit-p77',
  Ecogelec: 'ecogelec',
  "Plâtre d'Ivoire": 'platre-ivoire',
  Plakivoire: 'plakivoire',
  Starcol: 'starcol',
  Isocol: 'isocol',
  'Champion Colle': 'champion-colle',
  Crépi: 'crepi',
}

/** Outils utiles à chaque métier (ids de content/site.ts) */
const OUTILS: Record<UniversId, string[]> = {
  plasturgie: ['trouver', 'documents', 'garanties'],
  peinture: ['calculette', 'simulateur', 'documents'],
  finition: ['trouver', 'documents', 'academie'],
}

const L = {
  voirGamme: { fr: 'Voir la gamme', en: 'See the range' },
  produits: { fr: 'produits', en: 'products' },
  fiches: { fr: 'fiches techniques en PDF, sans inscription', en: 'data sheets in PDF, no sign-up' },
  nouveau: { fr: 'Nouveau en 2026', en: 'New in 2026' },
  nouveauTexte: {
    fr: 'Les plâtres, plaques et colles sortent du même complexe de Yopougon que les tubes et les peintures.',
    en: 'Plasters, boards and adhesives come out of the same Yopougon complex as our pipes and paints.',
  },
  marques: { fr: 'Les marques du métier', en: 'Brands in this line' },
  config: { fr: 'Le bon tube PVC-U pression, marqué pour votre réseau.', en: 'The right PVC-U pressure pipe, marked for your network.' },
  configIntro: {
    fr: 'Choisissez un diamètre et une pression : l’épaisseur de paroi vient de la fiche technique, et le tube s’imprime avec le marquage qu’il portera en sortie d’usine.',
    en: 'Pick a diameter and a pressure rating: wall thickness comes from the data sheet, and the pipe is printed with the marking it leaves the factory with.',
  },
  cuveTitre: { fr: 'La cuve en 360°', en: 'The tank in 360°' },
  cuveTexte: {
    fr: 'Faites-la tourner au doigt ou à la souris. Un seul modèle 3D, deux finitions : Roto Cuve bleue, Roto Pro noire, toutes deux en polyéthylène stabilisé contre les UV.',
    en: 'Turn it with a finger or the mouse. One 3D model, two finishes: blue Roto Cuve, black Roto Pro, both in UV-stabilised polyethylene.',
  },
  cuveAttente: {
    fr: 'Capacités et cotes : en attente de la fiche technique Roto.',
    en: 'Capacities and dimensions: awaiting the Roto data sheet.',
  },
  cuveChoix: { fr: 'Choisir le modèle', en: 'Choose the model' },
  cuveIndice: { fr: 'Glissez pour faire tourner', en: 'Drag to turn' },
  cuveGauche: { fr: 'Tourner la cuve vers la gauche', en: 'Turn the tank to the left' },
  cuveDroite: { fr: 'Tourner la cuve vers la droite', en: 'Turn the tank to the right' },
  cuveLabel: { fr: 'Cuve Roto en 3D, à faire pivoter', en: '3D Roto tank, to rotate' },
  cuveVoir: { fr: 'La fiche Roto Cuve', en: 'Roto Cuve product page' },
  fosseVoir: { fr: 'La fosse septique Roto FS', en: 'Roto FS septic tank' },
  specimen: {
    plasturgie: { fr: 'Chaque tube, ses cotes.', en: 'Every pipe, its dimensions.' },
    peinture: { fr: 'Chaque peinture, ses chiffres.', en: 'Every paint, its figures.' },
    finition: { fr: 'Chaque plaque, ses cotes.', en: 'Every board, its dimensions.' },
  },
  specimenIntro: {
    plasturgie: {
      fr: 'Diamètres, pressions, normes : les chiffres viennent des fiches techniques SIPPEC. Survolez une ligne pour voir le produit.',
      en: 'Diameters, pressure ratings, standards: the figures come from SIPPEC data sheets. Hover a row to see the product.',
    },
    peinture: {
      fr: 'Rendement, formats, temps de séchage : les chiffres viennent des fiches techniques SIPPEC. Survolez une ligne pour voir le produit.',
      en: 'Coverage, pack sizes, drying times: the figures come from SIPPEC data sheets. Hover a row to see the product.',
    },
    finition: {
      fr: 'Formats, épaisseurs, dosages : les chiffres viennent des fiches techniques SIPPEC. Survolez une ligne pour voir le produit.',
      en: 'Sizes, thicknesses, mixing ratios: the figures come from SIPPEC data sheets. Hover a row to see the product.',
    },
  },
  gamme: { fr: 'La gamme complète', en: 'The full range' },
  gammeIntro: {
    fr: 'Famille par famille, chaque produit avec sa fiche. Le PDF se télécharge sans inscription.',
    en: 'Family by family, each product with its data sheet. PDFs download without sign-up.',
  },
  catalogue: { fr: 'Dans le catalogue', en: 'In the catalogue' },
  solutions: { fr: 'Par ouvrage', en: 'By application' },
  solutionsTexte: {
    fr: 'Choisissez l’ouvrage : chaque solution liste les produits qui conviennent, avec leur fiche technique.',
    en: 'Pick the application: each solution lists the products that fit, with their data sheets.',
  },
  outils: { fr: 'Les outils du métier', en: 'Tools for this line' },
}

export function generateStaticParams() {
  return univers.map((u) => ({ id: u.id }))
}

export async function generateMetadata({ params }: PageProps<'/[lang]/metiers/[id]'>): Promise<Metadata> {
  const { lang, id } = await params
  const u = univers.find((x) => x.id === id)
  if (!hasLocale(lang) || !u) return {}
  return { title: `${tr(u.nom, lang)} : ${tr(u.sousTitre, lang)}`, description: tr(u.resume, lang) }
}

const nomFamille = (f: string, lang: Locale) => (lang === 'en' ? (FAMILLES[f] ?? f) : f)

export default async function PageMetier({ params }: PageProps<'/[lang]/metiers/[id]'>) {
  const { lang, id } = await params
  const u = univers.find((x) => x.id === id)
  if (!hasLocale(lang) || !u) notFound()
  const d = await getDictionary(lang)
  const nbProduits = produits.filter((p) => p.univers === u.id).length
  const nbFiches = produits.filter((p) => p.univers === u.id && p.fiche.disponible).length
  const logos = u.marques.filter((m) => LOGOS[m]).map((m) => ({ nom: m, src: `/marques/${LOGOS[m]}.webp` }))
  const familles = famillesDunUnivers(u.id)
  const pression = produits.find((p) => p.slug === 'pvc-u-pression')
  const articles = produitsCotes(u.id).map((p) => articleSpecimen(p, lang))
  const outils = OUTILS[u.id].map((o) => services.find((s) => s.id === o)).filter((s) => s !== undefined)
  const dests = destinations.filter((dd) => solutions[u.id][dd.id].length > 0)
  const avecMarques = logos.length >= 3

  return (
    <>
      {/* ── Ouverture : l'aplat et l'objet 3D du métier, comme dans le portail ── */}
      <HeroUnivers id={u.id}>
        <Fil encre label={d.nav.fil} etapes={[{ href: chemin(lang), nom: d.nav.accueilCourt }, { nom: tr(u.nom, lang) }]} />
        <h1 className="t-affiche m-0 mt-[clamp(48px,8vw,120px)]">{tr(u.nom, lang)}</h1>
        <p className="t-bloc m-0 mt-5">{tr(u.sousTitre, lang)}</p>
        {u.nouveau && (
          <p className="m-0 mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 max-w-[52ch]">
            <span className="shrink-0 bg-encre text-platre text-[13.5px] font-semibold px-2 py-1 rounded-[2px]">{L.nouveau[lang]}</span>
            <span>{L.nouveauTexte[lang]}</span>
          </p>
        )}
        <p className="chapo m-0 mt-6">{tr(u.resume, lang)}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#gamme" className="btn btn-plein">
            <span>
              {L.voirGamme[lang]}, <span className="num">{nbProduits}</span> {L.produits[lang]}
            </span>
          </a>
          <Link href={chemin(lang, `/devis?metier=${u.id}`)} className="btn btn-trait">
            {d.nav.devis}
          </Link>
        </div>
        <p className="petit m-0 mt-5">
          <span className="num text-[1.05rem]">{nbFiches}</span> {L.fiches[lang]}
        </p>
      </HeroUnivers>

      {/* ── Les marques ─────────────────────────────────────────────── */}
      {logos.length >= 3 && (
        <Section fond="blanc" bord="courbe" aria-labelledby="titre-marques">
          <div className="conteneur grille items-center pt-[clamp(40px,5vw,72px)] pb-6">
            <h2 id="titre-marques" className="t-titre m-0 lg:col-span-2">
              {L.marques[lang]}
            </h2>
            <ul className="lg:col-span-10 m-0 p-0 list-none grid grid-cols-3 sm:grid-cols-5 gap-2.5 max-lg:mt-5">
              {logos.map((l) => (
                <li key={l.nom} className="bg-platre rounded-[16px] grid place-items-center h-[84px] px-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.src} alt={l.nom} loading="lazy" className="max-h-[56%] max-w-[80%] object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {/* ── Plasturgie : le configurateur, le tube s'imprime ─────────── */}
      {u.id === 'plasturgie' && pression?.tableau && (
        <Section id="configurateur" fond="blanc" bord={avecMarques ? undefined : 'courbe'} className="bande scroll-mt-24" aria-labelledby="titre-config">
          <div className="conteneur">
            <div className="grille items-end mb-[clamp(32px,4vw,56px)]">
              <h2 id="titre-config" className="t-section m-0 lg:col-span-7">
                {L.config[lang]}
              </h2>
              <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.configIntro[lang]}</p>
            </div>
            <ConfigurateurTube tableau={pression.tableau} lang={lang} lienDevis={chemin(lang, '/devis?produit=pvc-u-pression')} />
          </div>
        </Section>
      )}

      {/* ── Finition : le mur éclaté ─────────────────────────────────── */}
      {u.id === 'finition' && (
        <Section fond="blanc" bord={avecMarques ? undefined : 'courbe'} className="bande" aria-labelledby="titre-mur">
          <div className="conteneur">
            <MurEclate textes={{ ecart: MUR.ecart[lang], label: MUR.label[lang] }} couches={couchesMur(lang)}>
              <h2 id="titre-mur" className="t-section m-0 text-[clamp(2.2rem,4vw,4rem)]">
                {MUR.titre[lang]}
              </h2>
              <p className="mt-5 mb-0 second">{MUR.intro[lang]}</p>
            </MurEclate>
          </div>
        </Section>
      )}

      {/* ── Fiches cotées ────────────────────────────────────────────── */}
      {articles.length >= 2 && (
        <Section fond="ivoire" bord="dents" className="bande" aria-labelledby="titre-specimen">
          <div className="conteneur">
          <div className="grille items-end mb-[clamp(32px,4vw,56px)]">
            <h2 id="titre-specimen" className="t-section m-0 lg:col-span-7">
              {L.specimen[u.id][lang]}
            </h2>
            <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.specimenIntro[u.id][lang]}</p>
          </div>
          <div className="panneau p-[clamp(10px,1.4vw,20px)]">
            <Specimen articles={articles} />
          </div>
          </div>
        </Section>
      )}

      {/* ── Plasturgie : la cuve en 360° ─────────────────────────────── */}
      {u.id === 'plasturgie' && (
        <Section fond="blanc" bord="courbe" sens={-1} className="bande" aria-labelledby="titre-cuve">
          <div className="conteneur">
            <Cuve360
              textes={{ cuve: 'Roto Cuve', pro: 'Roto Pro', choix: L.cuveChoix[lang], indice: L.cuveIndice[lang], label: L.cuveLabel[lang], gauche: L.cuveGauche[lang], droite: L.cuveDroite[lang] }}
            >
              <h2 id="titre-cuve" className="t-section m-0">
                {L.cuveTitre[lang]}
              </h2>
              <p className="mt-5 mb-0">{L.cuveTexte[lang]}</p>
              <p className="mt-4 mb-0 petit second">{L.cuveAttente[lang]}</p>
              <ul className="m-0 mt-6 p-0 list-none grid gap-2 font-semibold">
                <li>
                  <Link href={chemin(lang, '/produits/roto-cuve')} className="lien cible">
                    {L.cuveVoir[lang]}
                  </Link>
                </li>
                <li>
                  <Link href={chemin(lang, '/produits/roto-fs')} className="lien cible">
                    {L.fosseVoir[lang]}
                  </Link>
                </li>
              </ul>
            </Cuve360>
          </div>
        </Section>
      )}

      {/* ── La gamme, famille par famille ────────────────────────────── */}
      <Section id="gamme" fond="platre" bord="courbe" className="bande scroll-mt-24" aria-labelledby="titre-gamme">
        <div className="conteneur">
        <div className="grille items-end">
          <h2 id="titre-gamme" className="t-section m-0 lg:col-span-7">
            {L.gamme[lang]}
          </h2>
          <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.gammeIntro[lang]}</p>
        </div>
        <div className="mt-[clamp(40px,5vw,72px)] grid gap-[clamp(40px,5vw,72px)]">
          {familles.map(([famille, liste]) => (
            <div key={famille} id={encodeURIComponent(famille)} className="grille scroll-mt-24">
              <div className="lg:col-span-3 max-lg:mb-4">
                <h3 className="t-bloc m-0">{nomFamille(famille, lang)}</h3>
                <p className="m-0 mt-3 petit second">
                  <span className="num text-[1.05rem] text-encre">{liste.length}</span> {L.produits[lang]}
                </p>
                <Link
                  href={chemin(lang, `/produits?metier=${u.id}&famille=${encodeURIComponent(famille)}`)}
                  className="inline-block mt-3 text-[14px] font-semibold lien cible"
                >
                  {L.catalogue[lang]}
                </Link>
              </div>
              <div className="lg:col-span-9 panneau px-[clamp(14px,1.8vw,26px)] py-2">
                <ListeProduits liste={liste} lang={lang} famille={false} />
              </div>
            </div>
          ))}
        </div>
        </div>
      </Section>

      {/* ── Par ouvrage ──────────────────────────────────────────────── */}
      {dests.length > 0 && (
        <Section fond="blanc" bord="dents" className="bande" aria-labelledby="titre-solutions">
          <div className="conteneur">
            <div className="grille items-end">
              <h2 id="titre-solutions" className="t-section m-0 lg:col-span-7">
                {L.solutions[lang]}
              </h2>
              <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.solutionsTexte[lang]}</p>
            </div>
            <div className="mt-[clamp(32px,4vw,56px)] grid gap-x-[var(--gouttiere)] gap-y-12 md:grid-cols-2">
              {dests.map((dd) => (
                <div key={dd.id} className="rounded-[22px] bg-platre p-[clamp(22px,2.6vw,36px)]">
                  <h3 className="t-bloc m-0 pb-4">
                    <Link href={chemin(lang, `/solutions/${dd.id}#${u.id}`)} className="cible hover:underline underline-offset-[6px] decoration-2 decoration-orange">
                      {tr(dd.titre, lang)}
                    </Link>
                  </h3>
                  <ul className="m-0 p-0 list-none">
                    {solutions[u.id][dd.id].map((c) => (
                      <li key={c.id} className="border-t border-[var(--trait-a)] py-4 pointer-coarse:py-2">
                        <Link
                          href={chemin(lang, `/solutions/${dd.id}#${ancre(u.id, c.id)}`)}
                          className="cible t-titre hover:underline underline-offset-4 decoration-orange"
                        >
                          {tr(c.nom, lang)}
                        </Link>
                        {c.sous.length > 1 && (
                          <ul className="mt-2 pointer-coarse:mt-0 m-0 p-0 list-none flex flex-wrap gap-x-4 gap-y-1 pointer-coarse:gap-y-0 text-[14px] second">
                            {c.sous.map((ss) => (
                              <li key={ss.id}>
                                <Link
                                  href={chemin(lang, `/solutions/${dd.id}#${ancre(u.id, c.id, ss.id)}`)}
                                  className="cible hover:text-encre hover:underline underline-offset-4"
                                >
                                  {tr(ss.nom, lang)}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* ── Outils ──────────────────────────────────────────────────── */}
      {outils.length > 0 && (
        <Section fond="platre" bord="courbe" sens={-1} className="bande" aria-labelledby="titre-outils">
          <div className="conteneur">
          <h2 id="titre-outils" className="t-section m-0">
            {L.outils[lang]}
          </h2>
          <ul className="panneau mt-[clamp(32px,4vw,56px)] m-0 p-[clamp(8px,1vw,14px)] list-none grid md:grid-cols-3 gap-[clamp(6px,0.8vw,10px)]">
            {outils.map((s) => (
              <li key={s.id}>
                <Link href={chemin(lang, s.href)} className="group grid grid-cols-[auto_1fr] gap-4 h-full rounded-[16px] p-5 hover:bg-platre transition-colors">
                  <IconeService id={s.id} className="size-7 mt-0.5" />
                  <span>
                    <span className="t-titre block group-hover:underline underline-offset-4 decoration-orange">{tr(s.nom, lang)}</span>
                    <span className="block mt-1.5 text-[14px] second">{tr(s.texte, lang)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          </div>
        </Section>
      )}
    </>
  )
}
