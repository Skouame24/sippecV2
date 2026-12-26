import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale, chemin, tr, type Locale } from '@/i18n/config'
import { univers, produits, famillesDunUnivers, type UniversId } from '@/content/catalogue'
import { FAMILLES } from '@/content/traductions'
import { solutions, destinations } from '@/content/solutions'
import { services } from '@/content/site'
import { MUR, couchesMur } from '@/content/mur'
import { ancre } from '@/lib/vues'
import ConfigurateurTube from '@/components/site/ConfigurateurTube'
import IconeService from '@/components/site/IconeService'
import { LIBELLE, RAYONS_PEINTURE } from '@/content/vitrine'
import Cuve360 from '@/components/da/Cuve360'
import MurEclate from '@/components/da/MurEclate'
import Section from '@/components/site/Section'
import GuideSupports from '@/components/peinture/GuideSupports'
import GammePeinture from '@/components/peinture/GammePeinture'
import CouleursFinitions from '@/components/peinture/CouleursFinitions'
import HeroPeinture from '@/components/peinture/HeroPeinture'
import RailSections from '@/components/peinture/RailSections'
import { VitrineRayon, FocusProduit, BandeCatalogue } from '@/components/peinture/VitrinePeinture'
import ScenesPeinture from '@/components/peinture/ScenesPeinture'
import ScenesChantier from '@/components/peinture/ScenesChantier'
import FilmsCatalogue from '@/components/peinture/FilmsCatalogue'
import { KAKEMONOS } from '@/content/kakemonos'
import { Fragment } from 'react'
import { SUPPORTS, FINITIONS, NOM_ASPECT, VITRINES, HERO_PEINTURE } from '@/content/peintures'
import { cartesPeinture, cartesDe, rayonsPeinture, cartesTubes, cartesTubesDe, idFamille, cartesFinition, cartesChantierDe } from '@/lib/peinture'
import { HERO_FINITION, OUVRAGES, VITRINES_FINITION, FOCUS_FINITION } from '@/content/finitions'
import { HERO_TUBES, RESEAUX, VITRINES_TUBES, MARQUAGE, CERTIFS } from '@/content/tubes'
import { localiser } from '@/content/traductions'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { canon } from '@/lib/seo'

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
  peintureH1: { fr: 'Peintures pour murs et façades', en: 'Paints for walls and façades' },
  peintureHeroAlt: {
    fr: 'Pots de peinture SIPPEC présentés devant un chantier.',
    en: 'SIPPEC paint cans shown in front of a building site.',
  },
  produits: { fr: 'produits', en: 'products' },
  produit: { fr: 'produit', en: 'product' },
  fiches: { fr: 'fiches techniques en PDF, sans inscription', en: 'data sheets in PDF, no sign-up' },
  nouveau: { fr: 'Nouveau en 2026', en: 'New in 2026' },
  nouveauTexte: {
    fr: 'Les plâtres, plaques et colles sortent du même complexe de Yopougon que les tubes et les peintures.',
    en: 'Plasters, boards and adhesives come out of the same Yopougon complex as our pipes and paints.',
  },
  marques: { fr: 'Les marques du métier', en: 'Brands in this line' },
  config: { fr: 'Le bon tube PVC-U pression, marqué pour votre réseau.', en: 'The right PVC-U pressure pipe, marked for your network.' },
  configIntro: {
    fr: 'Choisissez un diamètre et une pression : l’épaisseur de paroi vient de la fiche technique, et le tube s’imprime avec le marquage qu’il portera en sortie d’usine.',
    en: 'Pick a diameter and a pressure rating: wall thickness comes from the data sheet, and the pipe is printed with the marking it leaves the factory with.',
  },
  cuveTitre: { fr: 'La cuve en 360°', en: 'The tank in 360°' },
  cuveTexte: {
    fr: 'Faites-la tourner au doigt, à la souris ou aux flèches. La Roto Cuve, réservoir d’eau vertical en polyéthylène stabilisé contre les UV.',
    en: 'Turn it with a finger, the mouse or the arrow keys. The Roto Cuve, a vertical water tank in UV-stabilised polyethylene.',
  },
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
      fr: 'Diamètres, pressions, normes : les chiffres viennent des fiches techniques SIPPEC. Survolez une ligne pour voir le produit.',
      en: 'Diameters, pressure ratings, standards: the figures come from SIPPEC data sheets. Hover a row to see the product.',
    },
    peinture: {
      fr: 'Rendement, formats, temps de séchage : les chiffres viennent des fiches techniques SIPPEC. Survolez une ligne pour voir le produit.',
      en: 'Coverage, pack sizes, drying times: the figures come from SIPPEC data sheets. Hover a row to see the product.',
    },
    finition: {
      fr: 'Formats, épaisseurs, dosages : les chiffres viennent des fiches techniques SIPPEC. Survolez une ligne pour voir le produit.',
      en: 'Sizes, thicknesses, mixing ratios: the figures come from SIPPEC data sheets. Hover a row to see the product.',
    },
  },
  gamme: { fr: 'La gamme complète', en: 'The full range' },
  gammePeintureTitre: { fr: 'À chaque surface, sa formule.', en: 'A formula for every surface.' },
  gammeIntro: {
    fr: 'Famille par famille, chaque produit avec sa page. Les fiches PDF disponibles se téléchargent sans inscription.',
    en: 'Family by family, each product with its page. Available PDF data sheets download without sign-up.',
  },
  gammeIntroPeinture: {
    fr: 'Des impressions aux revêtements de façade, retrouvez les produits selon les catégories du livret peinture.',
    en: 'From primers to façade coatings, browse the products by the categories in the paint brochure.',
  },
  catalogue: { fr: 'Dans le catalogue', en: 'In the catalogue' },
  cataloguePeinture: { fr: 'Voir tout le catalogue peinture', en: 'See the full paint catalogue' },
  categoriesPeinture: { fr: 'Catégories de la gamme peinture', en: 'Paint range categories' },
  categoriesPlasturgie: { fr: 'Catégories de la gamme tubes et cuves', en: 'Pipe and tank range categories' },
  categoriesFinition: { fr: 'Catégories de la gamme plâtres et colles', en: 'Plaster and adhesive range categories' },
  solutions: { fr: 'Par ouvrage', en: 'By application' },
  solutionsTexte: {
    fr: 'Choisissez l’ouvrage : chaque solution liste les produits qui conviennent, avec leur fiche technique.',
    en: 'Pick the application: each solution lists the products that fit, with their data sheets.',
  },
  outils: { fr: 'Les outils du métier', en: 'Tools for this line' },
  peintureSur: { fr: 'Peintures et chimie du bâtiment', en: 'Paints and building chemicals' },
  peintureAction: { fr: 'Explorer les produits', en: 'Explore the products' },
  peintureStorySur: { fr: 'Du support à la finition', en: 'From surface to finish' },
  peintureStoryTitre: {
    fr: 'Une belle finition se construit, couche après couche.',
    en: 'A lasting finish is built, coat by coat.',
  },
  peintureStoryIntro: {
    fr: 'Préparer le support, choisir la peinture, protéger les surfaces et révéler leur matière : chaque geste a son produit.',
    en: 'Prepare the surface, choose the paint, protect each material and bring out its character: every step has its product.',
  },
  peintureStoryEtapes: { fr: 'Les étapes de la finition', en: 'Finishing steps' },
  peintureStoryVoir: { fr: 'Découvrir le produit', en: 'Discover the product' },
  peintureSimulateur: { fr: 'Explorer les teintes', en: 'Explore colours' },
  sommaire: { fr: 'Sur cette page', en: 'On this page' },
  ancreGuide: { fr: 'Que voulez-vous peindre ?', en: 'What are you painting?' },
  ancreCouleurs: { fr: 'Couleurs et finitions', en: 'Colours and finishes' },
  ancreGamme: { fr: 'Toute la gamme', en: 'The full range' },
  guideSur: { fr: 'Choisir sa peinture', en: 'Choosing your paint' },
  guideTitre: { fr: 'Que voulez-vous peindre ?', en: 'What are you painting?' },
  guideIntro: {
    fr: 'Choisissez le support : le système conseillé s’affiche couche par couche, de la préparation à la finition, avec la fiche de chaque produit.',
    en: 'Pick the surface: the recommended system appears coat by coat, from preparation to finish, with each product’s data sheet.',
  },
  guideLabel: { fr: 'Supports à peindre', en: 'Surfaces to paint' },
  guideEtape: { fr: 'Couche', en: 'Coat' },
  guideDevis: { fr: 'Demander un devis pour ce chantier', en: 'Request a quote for this job' },
  couleursSur: { fr: 'Teintes à la machine', en: 'Machine-tinted shades' },
  couleursTitre: { fr: 'Une teinte, cinq finitions.', en: 'One colour, five finishes.' },
  couleursIntro: {
    fr: 'La finition change la couleur autant que la teinte. Choisissez une couleur, voyez-la en mat, velouté, satiné, brillant ou structuré, et la pièce où chaque aspect convient.',
    en: 'The finish changes a colour as much as the shade does. Pick a colour, see it in matt, eggshell, satin, gloss or textured, and the room each one suits.',
  },
  nuancier: { fr: 'Le nuancier, par familles', en: 'The colour chart, by family' },
  nuancierDemo: {
    fr: 'Teintes d’exemple : le nuancier SIPPEC (codes et références Pantone) arrive. Le Royal Vinylique Mat se teinte en machine au nuancier SIPPEC.',
    en: 'Example shades: the SIPPEC colour chart (codes and Pantone references) is on its way. Royal Vinylique Mat is machine-tinted to the SIPPEC chart.',
  },
  essayer: { fr: 'Essayer sur un mur', en: 'Try it on a wall' },
  choisie: { fr: 'Teinte choisie', en: 'Selected colour' },
  pieces: { fr: 'Où', en: 'Where' },
  produitsAspect: { fr: 'Dans la gamme', en: 'In the range' },
  gammeOu: { fr: 'Où', en: 'Where' },
  partout: { fr: 'Partout', en: 'Anywhere' },
  interieur: { fr: 'Intérieur', en: 'Interior' },
  exterieur: { fr: 'Extérieur', en: 'Exterior' },
  aspect: { fr: 'Aspect', en: 'Finish' },
  tous: { fr: 'Tous', en: 'All' },
  aucun: {
    fr: 'Aucun produit de ce rayon ne correspond à ces filtres. Effacez un filtre pour élargir la recherche.',
    en: 'No product in this aisle matches these filters. Clear a filter to widen the search.',
  },
  effacer: { fr: 'Effacer les filtres', en: 'Clear filters' },
  fichePdf: { fr: 'Fiche PDF', en: 'PDF sheet' },
  rendement: { fr: 'Rendement', en: 'Coverage' },
  heroSur: { fr: 'Peintures SIPPEC', en: 'SIPPEC paints' },
  heroTous: { fr: 'Tous les produits', en: 'All products' },
  heroDefiler: { fr: 'Aller à la gamme', en: 'Go to the range' },
  pause: { fr: 'Pause', en: 'Pause' },
  lecture: { fr: 'Lecture', en: 'Play' },
  voirProduit: { fr: 'Voir le produit', en: 'See the product' },
  voirRayon: { fr: 'Voir les {n} produits du rayon', en: 'See all {n} products in this aisle' },
  focus: { fr: 'Focus produit', en: 'Product focus' },
  focusDevis: { fr: 'Demander un devis', en: 'Request a quote' },
  plus: { fr: 'Voir {n} produits de plus', en: 'Show {n} more products' },
  tubesSur: { fr: 'Tubes et cuves SIPPEC', en: 'SIPPEC pipes and tanks' },
  tubesGuide: { fr: 'Quel réseau construisez-vous ?', en: 'What network are you building?' },
  tubesGuideSur: { fr: 'Choisir son tube', en: 'Choosing your pipe' },
  tubesGuideIntro: {
    fr: 'Choisissez le réseau : chaque étape affiche les tubes et les cuves qui conviennent, avec leur fiche technique.',
    en: 'Pick the network: each step shows the pipes and tanks that fit, with their data sheets.',
  },
  tubesGuideLabel: { fr: 'Réseaux', en: 'Networks' },
  tubesEtape: { fr: 'Étape', en: 'Step' },
  tubesDevis: { fr: 'Demander un devis pour ce réseau', en: 'Request a quote for this network' },
  tubesConfigTitre: { fr: 'Le bon tube PVC-U, marqué pour votre réseau.', en: 'The right PVC-U pipe, marked for your network.' },
  tubesCuveSur: { fr: 'Focus produit', en: 'Product focus' },
  marquageSur: { fr: 'Notre signature', en: 'Our signature' },
  marquageTitre: { fr: 'Chaque tube porte son marquage.', en: 'Every pipe carries its marking.' },
  marquageTexte: {
    fr: 'Imprimé en sortie d’extrudeuse : matière, diamètre, épaisseur, pression, norme et agrément. Ce qui est écrit sur le tube, c’est ce qui a été contrôlé.',
    en: 'Printed as it leaves the extruder: material, diameter, wall thickness, pressure, standard and approval. What is written on the pipe is what was checked.',
  },
  marquageRail: { fr: 'Le marquage', en: 'The marking' },
  tubesCatalogueSur: { fr: 'Tubes PVC, PEHD et PPR, cuves Roto', en: 'PVC, HDPE and PPR pipes, Roto tanks' },
  tubesCatalogueTitre: { fr: 'Découvrez toute la gamme tubes et cuves', en: 'Explore the full pipes and tanks range' },
  tubesGammeTitre: { fr: 'À chaque réseau, son tube.', en: 'A pipe for every network.' },
  tubesGammeIntro: {
    fr: 'Famille par famille, chaque produit avec sa fiche. Les fiches PDF se téléchargent sans inscription.',
    en: 'Family by family, each product with its data sheet. PDF sheets download without sign-up.',
  },
  tubesCatalogue: { fr: 'Voir tout le catalogue tubes et cuves', en: 'See the full pipes and tanks catalogue' },
  cote: { fr: 'À retenir', en: 'Key figure' },
  finitionGuide: { fr: 'Quel ouvrage réalisez-vous ?', en: 'What are you building?' },
  finitionGuideSur: { fr: 'Choisir ses produits', en: 'Choosing your products' },
  finitionGuideIntro: {
    fr: 'Choisissez l’ouvrage : chaque étape affiche les produits qui conviennent, de la plaque à la peinture, avec leur fiche technique.',
    en: 'Pick the job: each step shows the products that fit, from board to paint, with their data sheets.',
  },
  finitionGuideLabel: { fr: 'Ouvrages', en: 'Applications' },
  finitionDevis: { fr: 'Demander un devis pour cet ouvrage', en: 'Request a quote for this job' },
  murRail: { fr: 'Un mur, trois métiers', en: 'One wall, three trades' },
  finitionCatalogueSur: { fr: 'Plaques, plâtres, colles et crépi', en: 'Boards, plasters, adhesives and render' },
  finitionCatalogueTitre: { fr: 'Découvrez toute la gamme plâtres et colles', en: 'Explore the full plasters and adhesives range' },
  finitionGammeTitre: { fr: 'À chaque ouvrage, son produit.', en: 'A product for every job.' },
  finitionCatalogue: { fr: 'Voir tout le catalogue plâtres et colles', en: 'See the full plasters and adhesives catalogue' },
  catalogueSur: { fr: 'Les gammes Royal, Prince, Champion et Star', en: 'The Royal, Prince, Champion and Star ranges' },
  catalogueTitre: { fr: 'Découvrez tout notre catalogue peinture', en: 'Explore our full paint catalogue' },
  catalogueAction: { fr: 'Catalogue', en: 'Catalogue' },
  catalogueFiches: { fr: 'Fiches techniques en PDF', en: 'PDF data sheets' },
  catalogueRail: { fr: 'Catalogue', en: 'Catalogue' },
  chantierRail: { fr: 'Sur le chantier', en: 'On site' },
  filmsSur: { fr: 'Les films du catalogue', en: 'Catalogue films' },
  filmsTitre: { fr: 'Chaque gamme, en une minute.', en: 'Each range, in one minute.' },
  filmsTexte: { fr: 'L’usage, les points clés et la gamme de chaque famille de tubes, et les cuves Roto. Un film à la fois, son compris.', en: 'The use, key points and range of each pipe family, and the Roto tanks. One film at a time, with sound.' },
  filmsLire: { fr: 'Voir le film', en: 'Watch the film' },
  filmsFiche: { fr: 'Voir la fiche produit', en: 'View the product sheet' },
  filmsNote: { fr: 'Les valeurs des fiches techniques font foi.', en: 'The values in the technical data sheets prevail.' },
  filmsRail: { fr: 'Films', en: 'Films' },
  conseil: { fr: 'Le bon réflexe', en: 'Good practice' },
  conseilTexte: {
    fr: 'Un écran ne restitue jamais exactement une peinture. Avant un grand chantier, demandez un échantillon : la teinte se juge sur le mur, à la lumière du jour.',
    en: 'A screen never shows a paint exactly. Before a large job, ask for a sample: judge the colour on the wall, in daylight.',
  },
}

export function generateStaticParams() {
  return univers.map((u) => ({ id: u.id }))
}

export async function generateMetadata({ params }: PageProps<'/[lang]/metiers/[id]'>): Promise<Metadata> {
  const { lang, id } = await params
  const u = univers.find((x) => x.id === id)
  if (!hasLocale(lang) || !u) return {}
  const title = u.id === 'peinture' ? L.peintureH1[lang] : `${tr(LIBELLE[u.id], lang)}${lang === 'fr' ? '\u00a0: ' : ': '}${tr(u.sousTitre, lang)}`
  return { ...canon(lang, `/metiers/${u.id}`), title, description: tr(u.resume, lang) }
}

/** Teinte de fond et couleur du mot-clé de chaque univers */

/** Textes du composant de gamme filtrable (le libellé de la cote change selon le métier) */
const textesGamme = (lang: Locale, rendement: string, univers: 'peinture' | 'plasturgie' | 'finition' = 'peinture') => ({
  rayons: (univers === 'plasturgie' ? L.categoriesPlasturgie : univers === 'finition' ? L.categoriesFinition : L.categoriesPeinture)[lang],
  tous: L.tous[lang],
  ou: L.gammeOu[lang],
  partout: L.partout[lang],
  interieur: L.interieur[lang],
  exterieur: L.exterieur[lang],
  aspect: L.aspect[lang],
  aspects: {
    mat: tr(NOM_ASPECT.mat, lang),
    velours: tr(NOM_ASPECT.velours, lang),
    satin: tr(NOM_ASPECT.satin, lang),
    brillant: tr(NOM_ASPECT.brillant, lang),
    structure: tr(NOM_ASPECT.structure, lang),
  },
  produit: L.produit[lang],
  produits: L.produits[lang],
  aucun: L.aucun[lang],
  effacer: L.effacer[lang],
  fiche: L.fichePdf[lang],
  rendement,
  plus: L.plus[lang],
})

const nomFamille = (f: string, lang: Locale) => (lang === 'en' ? (FAMILLES[f] ?? f) : f)

export default async function PageMetier({ params }: PageProps<'/[lang]/metiers/[id]'>) {
  const { lang, id } = await params
  const u = univers.find((x) => x.id === id)
  if (!hasLocale(lang) || !u) notFound()
  const nbProduits = produits.filter((p) => p.univers === u.id).length
  const nbFiches = produits.filter((p) => p.univers === u.id && p.fiche.disponible).length
  const logos = u.marques.filter((m) => LOGOS[m]).map((m) => ({ nom: m, src: `/marques/${LOGOS[m]}.webp` }))
  const pression = produits.find((p) => p.slug === 'pvc-u-pression')
  // Un film par fichier (Roto Cuve et Roto FS partagent le même)
  const films = Object.entries(KAKEMONOS)
    .filter(([, k], i, tous) => tous.findIndex(([, x]) => x.src === k.src) === i)
    .flatMap(([slug, k]) => {
      const p = produits.find((x) => x.slug === slug)
      if (!p) return []
      const nom = slug === 'roto-cuve' ? 'Roto Cuve · Roto FS' : localiser(p, lang).nom
      return [{ ...k, nom, href: chemin(lang, `/produits/${slug}`) }]
    })
  const outils = OUTILS[u.id].map((o) => services.find((s) => s.id === o)).filter((s) => s !== undefined)
  const dests = destinations.filter((dd) => solutions[u.id][dd.id].length > 0)

  return (
    <>
      {/* ── Peinture : hero plein écran façon Sapec (vidéo dès qu'elle est déposée) ── */}
      {u.id === 'peinture' && (
        <>
          <RailSections />
          <ScenesPeinture />
          <HeroPeinture
            image={HERO_PEINTURE.image}
            cadrage={HERO_PEINTURE.cadrage}
            voile={HERO_PEINTURE.voile}
            fond={HERO_PEINTURE.fond}
            video={HERO_PEINTURE.video && existsSync(join(process.cwd(), 'public', HERO_PEINTURE.video)) ? HERO_PEINTURE.video : undefined}
            sur={L.heroSur[lang]}
            titre={L.peintureH1[lang]}
            devise={tr(HERO_PEINTURE.devise, lang)}
            action={L.heroTous[lang]}
            actionHref="#gamme"
            second={L.ancreGuide[lang]}
            secondHref="#guide"
            compte={`${nbProduits} ${L.produits[lang]} · ${nbFiches} ${L.fiches[lang]}`}
            t={{ pause: L.pause[lang], lecture: L.lecture[lang], defiler: L.heroDefiler[lang] }}
          />
          <ScenesChantier univers="peinture" lang={lang} rail={L.chantierRail[lang]} />
        </>
      )}

      {/* ══ Finition : même mise en scène que les peintures et les tubes (Sapec) ══ */}
      {u.id === 'finition' && (
        <>
          <RailSections />
          <ScenesPeinture />
          <HeroPeinture
            image={HERO_FINITION.image}
            cadrage={HERO_FINITION.cadrage}
            voile={HERO_FINITION.voile}
            video={existsSync(join(process.cwd(), 'public', HERO_FINITION.video)) ? HERO_FINITION.video : undefined}
            sur={`${tr(LIBELLE.finition, lang)} · ${L.nouveau[lang]}`}
            titre={tr(HERO_FINITION.titre, lang)}
            devise={tr(HERO_FINITION.devise, lang)}
            action={L.heroTous[lang]}
            actionHref="#gamme"
            second={L.finitionGuide[lang]}
            secondHref="#guide"
            compte={`${nbProduits} ${L.produits[lang]} · ${nbFiches} ${L.fiches[lang]}`}
            t={{ pause: L.pause[lang], lecture: L.lecture[lang], defiler: L.heroDefiler[lang] }}
          />
          <ScenesChantier univers="finition" lang={lang} rail={L.chantierRail[lang]} />
          <Section id="guide" fond="blanc" className="bande scroll-mt-24" aria-labelledby="titre-guide" data-rail={L.finitionGuide[lang]} data-ton="clair" data-scene="">
            <div className="conteneur">
              <div className="grille items-end mb-[clamp(32px,4vw,56px)]">
                <div className="lg:col-span-7">
                  <p className="v-sur" data-u="finition">{L.finitionGuideSur[lang]}</p>
                  <h2 id="titre-guide" className="t-section m-0">{L.finitionGuide[lang]}</h2>
                </div>
                <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.finitionGuideIntro[lang]}</p>
              </div>
              <GuideSupports
                supports={OUVRAGES.map((x) => ({
                  id: x.id,
                  nom: tr(x.nom, lang),
                  question: tr(x.question, lang),
                  image: x.image,
                  texte: tr(x.texte, lang),
                  couches: x.couches.map((c) => ({ role: tr(c.role, lang), texte: tr(c.texte, lang), produits: cartesChantierDe(c.produits, lang) })),
                }))}
                textes={{ label: L.finitionGuideLabel[lang], etape: L.tubesEtape[lang], devis: L.finitionDevis[lang], devisHref: chemin(lang, '/devis?metier=finition') }}
              />
            </div>
          </Section>
          {(() => {
            const focus = cartesChantierDe([FOCUS_FINITION.produit], lang)[0]
            const fp = produits.find((p) => p.slug === FOCUS_FINITION.produit)
            const points = fp ? (localiser(fp, lang).caracteristiques ?? []).slice(0, 4) : []
            return focus ? (
              <FocusProduit
                produit={focus}
                marque={FOCUS_FINITION.marque}
                ton={FOCUS_FINITION.ton}
                sur={L.focus[lang]}
                points={points}
                voir={L.voirProduit[lang]}
                devis={L.focusDevis[lang]}
                devisHref={chemin(lang, `/devis?produit=${focus.slug}`)}
              />
            ) : null
          })()}
          <Section fond="blanc" className="bande" aria-labelledby="titre-mur" data-rail={L.murRail[lang]} data-ton="clair" data-scene="">
            <div className="conteneur">
              <MurEclate textes={{ ecart: MUR.ecart[lang], label: MUR.label[lang] }} couches={couchesMur(lang)}>
                <h2 id="titre-mur" className="t-section m-0 text-[clamp(2.2rem,4vw,4rem)]">
                  {MUR.titre[lang]}
                </h2>
                <p className="mt-5 mb-0 second">{MUR.intro[lang]}</p>
              </MurEclate>
            </div>
          </Section>
          {VITRINES_FINITION.map((v, i) => {
            const n = produits.filter((p) => p.univers === 'finition' && p.famille === v.famille).length
            return (
              <VitrineRayon
                key={v.rayon}
                id={`vitrine-${v.rayon}`}
                sur={tr(v.sur, lang)}
                titre={tr(v.titre, lang)}
                texte={tr(v.texte, lang)}
                produits={cartesChantierDe(v.produits, lang)}
                tous={n > v.produits.length ? L.voirRayon[lang].replace('{n}', String(n)) : undefined}
                tousHref={`#rayon-${idFamille(v.famille)}`}
                voir={L.voirProduit[lang]}
                fond={i % 2 === 0 ? 'gris' : 'blanc'}
              />
            )
          })}
          <BandeCatalogue
            image="/media/finition/compo/gamme-large.webp"
            sur={L.finitionCatalogueSur[lang]}
            titre={L.finitionCatalogueTitre[lang]}
            action={L.catalogueAction[lang]}
            actionHref="#gamme"
            second={L.catalogueFiches[lang]}
            secondHref={chemin(lang, '/documents')}
            rail={L.catalogueRail[lang]}
          />
          {logos.length >= 3 && (
            <section className="marques-peinture" aria-labelledby="titre-marques-finition">
              <div className="conteneur">
                <h2 id="titre-marques-finition">{L.marques[lang]}</h2>
                <ul>
                  {logos.map((logo) => (
                    <li key={logo.nom}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={logo.src} alt={logo.nom} loading="lazy" />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
          <Section id="gamme" fond="platre" className="bande scroll-mt-24" aria-labelledby="titre-gamme" data-rail={L.ancreGamme[lang]} data-ton="clair">
            <div className="conteneur">
              <div className="grille items-end">
                <h2 id="titre-gamme" className="t-section m-0 lg:col-span-7">
                  {L.finitionGammeTitre[lang]}
                </h2>
                <div className="lg:col-span-4 lg:col-start-9 max-lg:mt-5">
                  <p className="m-0 second">{L.tubesGammeIntro[lang]}</p>
                  <Link href={chemin(lang, '/produits?metier=finition')} className="inline-block mt-4 font-semibold lien cible">
                    {L.finitionCatalogue[lang]}
                  </Link>
                </div>
              </div>
              <div className="mt-[clamp(32px,4vw,56px)]">
                <GammePeinture
                  cartes={cartesFinition(lang)}
                  rayons={famillesDunUnivers('finition').map(([f]) => ({ id: idFamille(f), nom: nomFamille(f, lang), image: '' }))}
                  filtreLieu={false}
                  t={textesGamme(lang, L.cote[lang], 'finition')}
                />
              </div>
            </div>
          </Section>
        </>
      )}

      {/* ══ Tubes et cuves : même mise en scène que les peintures (Sapec) ══ */}
      {u.id === 'plasturgie' && (
        <>
          <RailSections />
          <ScenesPeinture />
          <HeroPeinture
            image={HERO_TUBES.image}
            cadrage={HERO_TUBES.cadrage}
            voile={0.5}
            video={HERO_TUBES.video && existsSync(join(process.cwd(), 'public', HERO_TUBES.video)) ? HERO_TUBES.video : undefined}
            sur={L.tubesSur[lang]}
            titre={tr(HERO_TUBES.titre, lang)}
            devise={tr(HERO_TUBES.devise, lang)}
            action={L.heroTous[lang]}
            actionHref="#gamme"
            second={L.tubesGuide[lang]}
            secondHref="#guide"
            compte={`${nbProduits} ${L.produits[lang]} · ${nbFiches} ${L.fiches[lang]}`}
            t={{ pause: L.pause[lang], lecture: L.lecture[lang], defiler: L.heroDefiler[lang] }}
          />
          <ScenesChantier univers="plasturgie" lang={lang} rail={L.chantierRail[lang]} />
          <Section id="guide" fond="blanc" className="bande scroll-mt-24" aria-labelledby="titre-guide" data-rail={L.tubesGuide[lang]} data-ton="clair" data-scene="">
            <div className="conteneur">
              <div className="grille items-end mb-[clamp(32px,4vw,56px)]">
                <div className="lg:col-span-7">
                  <p className="v-sur" data-u="plasturgie">{L.tubesGuideSur[lang]}</p>
                  <h2 id="titre-guide" className="t-section m-0">{L.tubesGuide[lang]}</h2>
                </div>
                <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.tubesGuideIntro[lang]}</p>
              </div>
              <GuideSupports
                supports={RESEAUX.map((x) => ({
                  id: x.id,
                  nom: tr(x.nom, lang),
                  question: tr(x.question, lang),
                  image: x.image,
                  texte: tr(x.texte, lang),
                  couches: x.couches.map((c) => ({ role: tr(c.role, lang), texte: tr(c.texte, lang), produits: cartesTubesDe(c.produits, lang) })),
                }))}
                textes={{ label: L.tubesGuideLabel[lang], etape: L.tubesEtape[lang], devis: L.tubesDevis[lang], devisHref: chemin(lang, '/devis?metier=plasturgie') }}
              />
            </div>
          </Section>
          <FilmsCatalogue
            films={films}
            sur={L.filmsSur[lang]}
            titre={L.filmsTitre[lang]}
            texte={L.filmsTexte[lang]}
            lire={L.filmsLire[lang]}
            fiche={L.filmsFiche[lang]}
            note={L.filmsNote[lang]}
            rail={L.filmsRail[lang]}
          />
          {VITRINES_TUBES.map((v, i) => {
            const n = produits.filter((p) => p.univers === 'plasturgie' && p.famille === v.famille).length
            return (
              <Fragment key={v.rayon}>
                <VitrineRayon
                  id={`vitrine-${v.rayon}`}
                  sur={tr(v.sur, lang)}
                  titre={tr(v.titre, lang)}
                  texte={tr(v.texte, lang)}
                  produits={cartesTubesDe(v.produits, lang)}
                  tous={n > v.produits.length ? L.voirRayon[lang].replace('{n}', String(n)) : undefined}
                  tousHref={`#rayon-${idFamille(v.famille)}`}
                  voir={L.voirProduit[lang]}
                  fond={i % 2 === 0 ? 'gris' : 'blanc'}
                  photos
                />
                {v.rayon === 'eau-potable' && pression?.tableau && (
                  <section className="focus-tube" aria-labelledby="titre-config" data-rail={L.focus[lang]} data-ton="clair" data-scene="">
                    <div className="conteneur">
                      <header className="vitrine-peinture__tete">
                        <p className="vitrine-peinture__sur" data-revele="">{L.focus[lang]}</p>
                        <h2 id="titre-config" data-revele="" style={{ ['--i' as string]: 1 }}>{L.tubesConfigTitre[lang]}</h2>
                        <p className="vitrine-peinture__texte" data-revele="" style={{ ['--i' as string]: 2 }}>{L.configIntro[lang]}</p>
                      </header>
                      <div className="focus-tube__outil" data-revele="" style={{ ['--i' as string]: 3 }}>
                        <ConfigurateurTube tableau={pression.tableau} lang={lang} lienDevis={chemin(lang, '/devis?produit=pvc-u-pression')} />
                      </div>
                    </div>
                  </section>
                )}
                {v.rayon === 'forage-stockage' && (
                  <section className="focus-cuve" aria-labelledby="titre-cuve" data-rail={L.cuveTitre[lang]} data-ton="clair" data-scene="">
                    <div className="conteneur">
                      <Cuve360 textes={{ indice: L.cuveIndice[lang], label: L.cuveLabel[lang], gauche: L.cuveGauche[lang], droite: L.cuveDroite[lang] }}>
                        <p className="focus-peinture__sur">{L.tubesCuveSur[lang]}</p>
                        <h2 id="titre-cuve" className="focus-cuve__titre">{L.cuveTitre[lang]}</h2>
                        <p className="focus-peinture__resume">{L.cuveTexte[lang]}</p>
                        <div className="focus-peinture__actions">
                          <Link href={chemin(lang, '/produits/roto-cuve')} className="focus-peinture__bouton">
                            {L.cuveVoir[lang]} <span aria-hidden="true">›</span>
                          </Link>
                          <Link href={chemin(lang, '/produits/roto-fs')} className="focus-peinture__lien">
                            {L.fosseVoir[lang]}
                          </Link>
                        </div>
                      </Cuve360>
                    </div>
                  </section>
                )}
                {v.rayon === 'assainissement' && (
                  <section className="marquage-tube" aria-labelledby="titre-marquage" data-rail={L.marquageRail[lang]} data-ton="sombre" data-scene="">
                    <p className="marquage-tube__ligne" aria-hidden="true">
                      <span>{MARQUAGE}</span>
                      <span>{MARQUAGE}</span>
                    </p>
                    <div className="conteneur marquage-tube__grille">
                      <div data-revele="">
                        <p className="focus-peinture__sur">{L.marquageSur[lang]}</p>
                        <h2 id="titre-marquage">{L.marquageTitre[lang]}</h2>
                        <p className="focus-peinture__resume">{L.marquageTexte[lang]}</p>
                      </div>
                      <ul className="marquage-tube__certifs">
                        {CERTIFS.map((c, k) => (
                          <li key={c.nom} data-revele="" style={{ ['--i' as string]: k }}>
                            <b>{c.nom}</b>
                            <span>{tr(c.texte, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="marquage-tube__ligne marquage-tube__ligne--bas" aria-hidden="true">
                      <span>{MARQUAGE}</span>
                      <span>{MARQUAGE}</span>
                    </p>
                  </section>
                )}
              </Fragment>
            )
          })}
          <BandeCatalogue
            image="/media/intro/plasturgie.webp"
            sur={L.tubesCatalogueSur[lang]}
            titre={L.tubesCatalogueTitre[lang]}
            action={L.catalogueAction[lang]}
            actionHref="#gamme"
            second={L.catalogueFiches[lang]}
            secondHref={chemin(lang, '/documents')}
            rail={L.catalogueRail[lang]}
          />
          <Section id="gamme" fond="platre" className="bande scroll-mt-24" aria-labelledby="titre-gamme" data-rail={L.ancreGamme[lang]} data-ton="clair">
            <div className="conteneur">
              <div className="grille items-end">
                <h2 id="titre-gamme" className="t-section m-0 lg:col-span-7">
                  {L.tubesGammeTitre[lang]}
                </h2>
                <div className="lg:col-span-4 lg:col-start-9 max-lg:mt-5">
                  <p className="m-0 second">{L.tubesGammeIntro[lang]}</p>
                  <Link href={chemin(lang, '/produits?metier=plasturgie')} className="inline-block mt-4 font-semibold lien cible">
                    {L.tubesCatalogue[lang]}
                  </Link>
                </div>
              </div>
              <div className="mt-[clamp(32px,4vw,56px)]">
                <GammePeinture
                  cartes={cartesTubes(lang)}
                  rayons={famillesDunUnivers('plasturgie').map(([f]) => ({ id: idFamille(f), nom: nomFamille(f, lang), image: '' }))}
                  filtreLieu={false}
                  t={textesGamme(lang, L.cote[lang], 'plasturgie')}
                />
              </div>
            </div>
          </Section>
        </>
      )}

      {/* ── Peinture : quel support ? le système couche par couche ──── */}
      {u.id === 'peinture' && (
        <Section id="guide" fond="blanc" className="bande scroll-mt-24" aria-labelledby="titre-guide" data-rail={L.ancreGuide[lang]} data-ton="clair" data-scene="">
          <div className="conteneur">
            <div className="grille items-end mb-[clamp(32px,4vw,56px)]">
              <div className="lg:col-span-7">
                <p className="v-sur" data-u="peinture">{L.guideSur[lang]}</p>
                <h2 id="titre-guide" className="t-section m-0">{L.guideTitre[lang]}</h2>
              </div>
              <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.guideIntro[lang]}</p>
            </div>
            <GuideSupports
              supports={SUPPORTS.map((x) => ({
                id: x.id,
                nom: tr(x.nom, lang),
                question: tr(x.question, lang),
                image: x.image,
                texte: tr(x.texte, lang),
                couches: x.couches.map((c) => ({ role: tr(c.role, lang), texte: tr(c.texte, lang), produits: cartesDe(c.produits, lang) })),
              }))}
              textes={{ label: L.guideLabel[lang], etape: L.guideEtape[lang], devis: L.guideDevis[lang], devisHref: chemin(lang, '/devis?metier=peinture') }}
            />
          </div>
        </Section>
      )}

      {/* ── Peinture : la vitrine, rayon par rayon, et les focus produit (façon Sapec) ── */}
      {u.id === 'peinture' &&
        VITRINES.map((v, i) => {
          const rayon = RAYONS_PEINTURE.find((r) => r.id === v.rayon)
          const n = rayonsPeinture().find((r) => r.id === v.rayon)?.n ?? 0
          const focus = v.focus && cartesDe([v.focus.produit], lang)[0]
          const fp = v.focus && produits.find((p) => p.slug === v.focus!.produit)
          const points = fp ? (localiser(fp, lang).caracteristiques ?? []).slice(0, 4) : []
          return (
            <Fragment key={v.rayon}>
              <VitrineRayon
                id={`vitrine-${v.rayon}`}
                sur={tr(v.sur, lang)}
                titre={tr(v.titre, lang)}
                texte={tr(v.texte, lang)}
                produits={cartesDe(v.produits, lang)}
                tous={n > v.produits.length ? L.voirRayon[lang].replace('{n}', String(n)) : undefined}
                tousHref={`#rayon-${rayon?.id ?? v.rayon}`}
                voir={L.voirProduit[lang]}
                fond={i % 2 === 0 ? 'gris' : 'blanc'}
              />
              {focus && v.focus && (
                <FocusProduit
                  produit={focus}
                  marque={v.focus.marque}
                  ton={v.focus.ton}
                  sur={L.focus[lang]}
                  points={points.length > 0 ? points : focus.rendement ? [[L.rendement[lang], focus.rendement]] : []}
                  voir={L.voirProduit[lang]}
                  devis={L.focusDevis[lang]}
                  devisHref={chemin(lang, `/devis?produit=${focus.slug}`)}
                />
              )}
            </Fragment>
          )
        })}

      {u.id === 'peinture' && (
        <BandeCatalogue
          image="/media/covers/choix-peinture-cover.webp"
          sur={L.catalogueSur[lang]}
          titre={L.catalogueTitre[lang]}
          action={L.catalogueAction[lang]}
          actionHref="#gamme"
          second={L.catalogueFiches[lang]}
          secondHref={chemin(lang, '/documents')}
          rail={L.catalogueRail[lang]}
        />
      )}

      {u.id === 'peinture' && (
        <section className="marques-peinture" aria-labelledby="titre-marques-peinture">
          <div className="conteneur">
            <h2 id="titre-marques-peinture">{L.marques[lang]}</h2>
            <ul>
              {logos.map((logo) => (
                <li key={logo.nom}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.nom} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Peinture : couleurs et finitions ─────────────────────────── */}
      {u.id === 'peinture' && (
        <Section id="couleurs" fond="ivoire" bord="courbe" className="bande scroll-mt-24" aria-labelledby="titre-couleurs" data-rail={L.ancreCouleurs[lang]} data-ton="clair">
          <div className="conteneur">
            <div className="grille items-end mb-[clamp(32px,4vw,56px)]">
              <div className="lg:col-span-7">
                <p className="v-sur" data-u="peinture">{L.couleursSur[lang]}</p>
                <h2 id="titre-couleurs" className="t-section m-0">{L.couleursTitre[lang]}</h2>
              </div>
              <p className="m-0 second lg:col-span-4 lg:col-start-9 max-lg:mt-5">{L.couleursIntro[lang]}</p>
            </div>
            <CouleursFinitions
              lang={lang}
              simulateur={chemin(lang, '/simulateur')}
              finitions={FINITIONS.map((f) => ({
                aspect: f.aspect,
                nom: tr(NOM_ASPECT[f.aspect], lang),
                brillance: f.brillance,
                texte: tr(f.texte, lang),
                pieces: tr(f.pieces, lang),
                produits: cartesDe(f.produits, lang).map((c) => ({ slug: c.slug, nom: c.nom, href: c.href })),
              }))}
              t={{
                nuancier: L.nuancier[lang],
                demo: L.nuancierDemo[lang],
                essayer: L.essayer[lang],
                pieces: L.pieces[lang],
                produits: L.produitsAspect[lang],
                choisie: L.choisie[lang],
                conseil: L.conseil[lang],
                conseilTexte: L.conseilTexte[lang],
              }}
            />
          </div>
        </Section>
      )}

      {/* ── La gamme, famille par famille ────────────────────────────── */}
      {u.id === 'peinture' ? (
        <>
          <Section id="gamme" fond="platre" bord="courbe" className="bande scroll-mt-24" aria-labelledby="titre-gamme" data-rail={L.ancreGamme[lang]} data-ton="clair">
            <div className="conteneur">
              <div className="grille items-end">
                <h2 id="titre-gamme" className="t-section m-0 lg:col-span-7">
                  {L.gammePeintureTitre[lang]}
                </h2>
                <div className="lg:col-span-4 lg:col-start-9 max-lg:mt-5">
                  <p className="m-0 second">{L.gammeIntroPeinture[lang]}</p>
                  <Link href={chemin(lang, '/produits?metier=peinture')} className="inline-block mt-4 font-semibold lien cible">
                    {L.cataloguePeinture[lang]}
                  </Link>
                </div>
              </div>
              <div className="mt-[clamp(32px,4vw,56px)]">
                <GammePeinture
                  cartes={cartesPeinture(lang)}
                  rayons={RAYONS_PEINTURE.map((r) => ({ id: r.id, nom: tr(r.nom, lang), image: r.image }))}
                  t={textesGamme(lang, L.rendement[lang])}
                />
              </div>
            </div>
          </Section>
        </>
      ) : null}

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
