/*
  Guide peinture : « quel produit pour quel support », les finitions et les attributs de chaque peinture.
  Présentation inspirée des références données par SIPPEC (Sapec : gamme rangée par usage ; Seigneurie :
  couleur, finition et support expliqués ensemble). Les aspects, destinations et rendements viennent des
  fiches techniques et de l'ancien site sippec.ci (catalogue.ts, ancien-site.json) ; rien n'est inventé :
  quand une fiche ne dit rien, le champ reste vide.
*/
import type { T } from '@/i18n/config'

export type Aspect = 'mat' | 'velours' | 'satin' | 'brillant' | 'structure'
export type Lieu = 'interieur' | 'exterieur'

export type AttributsPeinture = {
  aspect?: Aspect
  lieux?: Lieu[]
  /** Phase aqueuse (acrylique, vinylique) ou phase solvant (alkyde, cellulosique) */
  base?: 'eau' | 'solvant'
}

/** Attributs relevés produit par produit (résumés et fiches) */
export const ATTRIBUTS: Record<string, AttributsPeinture> = {
  'royal-vinylique-mat': { aspect: 'mat', lieux: ['interieur', 'exterieur'], base: 'eau' },
  'royal-vinylique-satine': { aspect: 'satin', lieux: ['interieur', 'exterieur'], base: 'eau' },
  'royal-vinylique-veloute': { aspect: 'velours', lieux: ['interieur', 'exterieur'], base: 'eau' },
  'royal-mat-int-ext': { aspect: 'mat', lieux: ['interieur', 'exterieur'], base: 'eau' },
  'champion-vinylique-interieur': { aspect: 'mat', lieux: ['interieur'], base: 'eau' },
  'champion-vinylique-exterieur': { aspect: 'mat', lieux: ['exterieur'], base: 'eau' },
  'prince-vinylique': { aspect: 'mat', lieux: ['interieur'], base: 'eau' },
  'star-vinylique-mat': { aspect: 'mat', lieux: ['interieur', 'exterieur'], base: 'eau' },
  'royal-glycero-brillant': { aspect: 'brillant', base: 'solvant' },
  'royal-glycero-mat': { aspect: 'mat', base: 'solvant' },
  'champion-glycero-brillant': { aspect: 'brillant', base: 'solvant' },
  'prince-glycero-brillant': { aspect: 'brillant', base: 'solvant' },
  'email-laque-brillant': { aspect: 'brillant', base: 'solvant' },
  graffiato: { aspect: 'structure', lieux: ['exterieur'] },
  granipro: { aspect: 'structure', lieux: ['exterieur'] },
  marmorex: { aspect: 'structure', lieux: ['exterieur'], base: 'eau' },
  aquaflex: { aspect: 'velours', lieux: ['exterieur'] },
  isoplast: { aspect: 'velours', lieux: ['exterieur'] },
  fixoprim: { aspect: 'mat', lieux: ['interieur', 'exterieur'], base: 'eau' },
  'enduit-pate-77': { aspect: 'mat', lieux: ['interieur'], base: 'eau' },
  'enduit-pate-76': { aspect: 'mat', lieux: ['interieur'], base: 'eau' },
  'star-enduit-ciment': { aspect: 'mat', lieux: ['exterieur'], base: 'eau' },
  'anti-rouille-primaire': { aspect: 'satin', base: 'solvant' },
  'peinture-routiere': { aspect: 'mat', lieux: ['exterieur'] },
  'vernis-marin-concentre': { aspect: 'brillant', lieux: ['exterieur'], base: 'solvant' },
  'vernis-teinte': { aspect: 'satin', lieux: ['interieur', 'exterieur'], base: 'solvant' },
  'vernis-a-eau': { aspect: 'brillant', base: 'eau' },
  'vernis-cellulosique-brillant': { aspect: 'brillant', lieux: ['interieur'], base: 'solvant' },
  'vernis-cellulosique-mat': { aspect: 'mat', lieux: ['interieur'], base: 'solvant' },
  'vernis-pae-clair': { aspect: 'brillant', base: 'solvant' },
  'vernis-pae-rouge': { aspect: 'brillant', base: 'solvant' },
  'peinture-a-tableau-glycero': { aspect: 'mat', lieux: ['interieur'], base: 'solvant' },
  'peinture-a-tableau-vinylique': { aspect: 'mat', lieux: ['interieur'], base: 'eau' },
}

export const NOM_ASPECT: Record<Aspect, T> = {
  mat: { fr: 'Mat', en: 'Matt' },
  velours: { fr: 'Velouté', en: 'Eggshell' },
  satin: { fr: 'Satiné', en: 'Satin' },
  brillant: { fr: 'Brillant', en: 'Gloss' },
  structure: { fr: 'Structuré', en: 'Textured' },
}

export const NOM_LIEU: Record<Lieu, T> = {
  interieur: { fr: 'Intérieur', en: 'Interior' },
  exterieur: { fr: 'Extérieur', en: 'Exterior' },
}

export const NOM_BASE: Record<'eau' | 'solvant', T> = {
  eau: { fr: 'À l’eau', en: 'Water-based' },
  solvant: { fr: 'Glycéro / solvant', en: 'Solvent-based' },
}

/* ── Quel support ? Le système conseillé, couche par couche ─────────────────────────── */

export type Couche = { role: T; texte: T; produits: string[] }
export type Support = { id: string; nom: T; question: T; image: string; texte: T; couches: Couche[] }

const PREPARER: T = { fr: 'Préparer', en: 'Prepare' }
const IMPRIMER: T = { fr: 'Imprimer', en: 'Prime' }
const FINIR: T = { fr: 'Finir', en: 'Finish' }
const PROTEGER: T = { fr: 'Protéger', en: 'Protect' }

export const SUPPORTS: Support[] = [
  {
    id: 'murs',
    nom: { fr: 'Murs et plafonds intérieurs', en: 'Interior walls and ceilings' },
    question: { fr: 'Salon, chambre, bureau, couloir', en: 'Living room, bedroom, office, hallway' },
    image: '/media/peinture/scenes/murs.webp',
    texte: {
      fr: 'Une impression, un enduit de lissage, puis deux couches de vinylique : mat pour masquer les défauts, satiné pour lessiver.',
      en: 'A primer, a smoothing filler, then two coats of vinyl paint: matt to hide flaws, satin to wash.',
    },
    couches: [
      {
        role: IMPRIMER,
        texte: { fr: 'Fixer le fond, une couche diluée', en: 'Seal the surface, one thinned coat' },
        produits: ['fixoprim'],
      },
      {
        role: PREPARER,
        texte: { fr: 'Reboucher et lisser le mur', en: 'Fill and smooth the wall' },
        produits: ['enduit-pate-77', 'enduit-pate-76'],
      },
      {
        role: FINIR,
        texte: { fr: 'Deux couches de peinture murale', en: 'Two coats of wall paint' },
        produits: ['royal-vinylique-mat', 'royal-vinylique-satine', 'royal-vinylique-veloute', 'prince-vinylique', 'champion-vinylique-interieur'],
      },
    ],
  },
  {
    id: 'facades',
    nom: { fr: 'Façades et murs extérieurs', en: 'Façades and exterior walls' },
    question: { fr: 'Soleil, pluie, poussière', en: 'Sun, rain, dust' },
    image: '/media/peinture/scenes/facades.webp',
    texte: {
      fr: 'Sur un fond brut, un enduit ciment puis l’impression. En finition, une peinture lisse ou un revêtement épais qui décore et protège.',
      en: 'On raw render, a cement coat then the primer. To finish, a smooth paint or a thick coating that decorates and protects.',
    },
    couches: [
      {
        role: PREPARER,
        texte: { fr: 'Traiter les fonds bruts', en: 'Treat raw surfaces' },
        produits: ['star-enduit-ciment'],
      },
      {
        role: IMPRIMER,
        texte: { fr: 'Impression pigmentée acrylique', en: 'Pigmented acrylic primer' },
        produits: ['fixoprim'],
      },
      {
        role: FINIR,
        texte: { fr: 'Peinture de façade ou revêtement décoratif', en: 'Façade paint or decorative coating' },
        produits: ['royal-vinylique-mat', 'royal-mat-int-ext', 'champion-vinylique-exterieur', 'graffiato', 'marmorex', 'aquaflex'],
      },
    ],
  },
  {
    id: 'bois',
    nom: { fr: 'Bois : portes, meubles, charpentes', en: 'Wood: doors, furniture, frames' },
    question: { fr: 'Protéger le bois ou le laquer', en: 'Protect the wood or lacquer it' },
    image: '/media/catalogue/section/21/boiserie.webp',
    texte: {
      fr: 'Traiter d’abord le bois, puis le vernir pour garder son veinage, ou le laquer pour le couvrir d’une couleur.',
      en: 'Treat the wood first, then varnish it to keep the grain, or lacquer it to cover it in colour.',
    },
    couches: [
      {
        role: PREPARER,
        texte: { fr: 'Traiter le bois brut', en: 'Treat bare wood' },
        produits: ['traitement-des-bois'],
      },
      {
        role: PROTEGER,
        texte: { fr: 'Vernir et garder le veinage', en: 'Varnish and keep the grain' },
        produits: ['vernis-marin-concentre', 'vernis-teinte', 'vernis-a-eau', 'vernis-cellulosique-brillant', 'vernis-cellulosique-mat'],
      },
      {
        role: FINIR,
        texte: { fr: 'Ou laquer en couleur', en: 'Or lacquer in colour' },
        produits: ['royal-glycero-brillant', 'royal-glycero-mat', 'prince-glycero-brillant', 'champion-glycero-brillant'],
      },
    ],
  },
  {
    id: 'metal',
    nom: { fr: 'Métal : portails, grilles, ferronnerie', en: 'Metal: gates, grilles, ironwork' },
    question: { fr: 'Arrêter la rouille, puis laquer', en: 'Stop rust, then lacquer' },
    image: '/media/peinture/scenes/metal.webp',
    texte: {
      fr: 'Sur l’acier, toujours un primaire antirouille d’abord. Il se recouvre ensuite de toutes les laques glycéro.',
      en: 'On steel, always a rust-inhibiting primer first. Any alkyd lacquer can then go over it.',
    },
    couches: [
      {
        role: PREPARER,
        texte: { fr: 'Dégraisser et nettoyer', en: 'Degrease and clean' },
        produits: ['diluant-c'],
      },
      {
        role: IMPRIMER,
        texte: { fr: 'Primaire antirouille', en: 'Rust-inhibiting primer' },
        produits: ['anti-rouille-primaire'],
      },
      {
        role: FINIR,
        texte: { fr: 'Laque de finition', en: 'Finishing lacquer' },
        produits: ['royal-glycero-brillant', 'email-laque-brillant', 'champion-glycero-brillant', 'prince-glycero-brillant'],
      },
    ],
  },
  {
    id: 'etancheite',
    nom: { fr: 'Toitures-terrasses et voirie', en: 'Flat roofs and roads' },
    question: { fr: 'Imperméabiliser, marquer le sol', en: 'Waterproof, mark the ground' },
    image: '/media/catalogue/section/40/peinture-etancheite.webp',
    texte: {
      fr: 'Un revêtement garnissant pour imperméabiliser murs et terrasses, une peinture homologuée pour le marquage routier.',
      en: 'A filling coating to waterproof walls and terraces, an approved paint for road marking.',
    },
    couches: [
      {
        role: { fr: 'Imperméabiliser', en: 'Waterproof' },
        texte: { fr: 'Murs et toitures-terrasses', en: 'Walls and flat roofs' },
        produits: ['isoplast'],
      },
      {
        role: { fr: 'Marquer', en: 'Mark' },
        texte: { fr: 'Marquage routier', en: 'Road marking' },
        produits: ['peinture-routiere'],
      },
    ],
  },
]

/* ── Les finitions : quel aspect pour quelle pièce ──────────────────────────────────── */

export type Finition = { aspect: Aspect; brillance: number; texte: T; pieces: T; produits: string[] }

/** Conseils d'usage généraux du métier ; les produits cités sont ceux de la gamme qui ont cet aspect */
export const FINITIONS: Finition[] = [
  {
    aspect: 'mat',
    brillance: 0,
    texte: {
      fr: 'Ne renvoie pas la lumière et masque les petits défauts du mur.',
      en: 'Does not reflect light and hides small flaws in the wall.',
    },
    pieces: { fr: 'Séjours, chambres, plafonds, façades', en: 'Living rooms, bedrooms, ceilings, façades' },
    produits: ['royal-vinylique-mat', 'prince-vinylique', 'champion-vinylique-interieur'],
  },
  {
    aspect: 'velours',
    brillance: 1,
    texte: {
      fr: 'Un reflet léger, plus facile à entretenir qu’un mat.',
      en: 'A soft sheen, easier to keep clean than matt.',
    },
    pieces: { fr: 'Pièces de vie, façades exposées', en: 'Living areas, exposed façades' },
    produits: ['royal-vinylique-veloute', 'aquaflex'],
  },
  {
    aspect: 'satin',
    brillance: 2,
    texte: {
      fr: 'Lessivable : se nettoie à l’éponge sans marquer.',
      en: 'Washable: wipes clean with a sponge without marking.',
    },
    pieces: { fr: 'Cuisines, couloirs, chambres d’enfants', en: 'Kitchens, hallways, children’s rooms' },
    produits: ['royal-vinylique-satine', 'vernis-teinte'],
  },
  {
    aspect: 'brillant',
    brillance: 3,
    texte: {
      fr: 'Un film tendu et dur, qui résiste aux chocs et aux lavages.',
      en: 'A hard, smooth film that stands up to knocks and washing.',
    },
    pieces: { fr: 'Portes, fenêtres, boiseries, métal', en: 'Doors, windows, woodwork, metal' },
    produits: ['royal-glycero-brillant', 'prince-glycero-brillant', 'email-laque-brillant'],
  },
  {
    aspect: 'structure',
    brillance: 0,
    texte: {
      fr: 'Un relief appliqué à la taloche, qui décore et protège la façade.',
      en: 'A relief applied with a float, decorating and protecting the façade.',
    },
    pieces: { fr: 'Façades neuves ou à rénover', en: 'New or renovated façades' },
    produits: ['graffiato', 'marmorex', 'granipro'],
  },
]

/** Rendement lisible depuis les caractéristiques ou les données d'application de l'ancien site */
export function rendementDe(caracteristiques: [string, string][] | undefined, infos: string | undefined): string | undefined {
  const c = caracteristiques?.find(([k]) => k === 'Rendement')?.[1]
  if (c) return c.replace(/^Murs : /, '').replace(/ par (couche|passe)$/, '').replace(/ en (deux|une) couches?$/, '')
  if (!infos) return undefined
  const m = infos.replace(/\n/g, ' ').match(/(\d+(?:[,.]\d+)?(?:\s*(?:à|-)\s*\d+(?:[,.]\d+)?)?)\s*(m²|m2)\s*\/\s*(kg|l|L)/i)
  return m ? `${m[1].replace('-', 'à').replace(/\s+/g, ' ')} m²/${m[3].toLowerCase() === 'l' ? 'L' : 'kg'}` : undefined
}

/** Le même rendement en anglais */
export const rendementEn = (r: string) => r.replace(/ à /g, ' to ').replace(/(\d),(\d)/g, '$1.$2').replace(/ de mélange/, ' of mix')

/* ── Vitrine façon Sapec : grands pots par rayon, puis un « focus produit » ─────────── */

export type Focus = { produit: string; marque: string; ton: 'bleu' | 'encre' }
export type Vitrine = { rayon: string; sur: T; titre: T; texte: T; produits: string[]; focus?: Focus }

/** Le hero : déposer la vidéo dans public/media/peinture/hero.mp4, elle remplace l'image toute seule */
export const HERO_PEINTURE = {
  /**
   * Tour du 26/12 (version 3) : « de la couleur, en grand » à la place du seau gris sur béton (vidéo Kling,
   * gardée dans public/media/peinture mais plus jouée). Mur pétrole, vrais pots Royal et Fixoprim à droite.
   */
  image: '/media/peinture/hero-couleur.webp',
  video: undefined as string | undefined,
  cadrage: '72% 50%',
  voile: 0.12,
  /** Couleur du mur de l'image, reprise en fond sur téléphone */
  fond: '#1f5d5a',
  /** Accroche des brochures SIPPEC (diapositive peinture de l'accueil) */
  devise: { fr: 'Protéger. Durer. Embellir.', en: 'Protect. Last. Beautify.' } as T,
}

export const VITRINES: Vitrine[] = [
  {
    rayon: 'eau',
    sur: { fr: 'Pour les murs, dedans et dehors', en: 'For walls, inside and out' },
    titre: { fr: 'Peintures murales à l’eau', en: 'Water-based wall paints' },
    texte: {
      fr: 'Mates, veloutées ou satinées : des vinyliques aux copolymères acryliques, pour les pièces de vie comme pour les façades.',
      en: 'Matt, eggshell or satin: acrylic copolymer vinyl paints, for living spaces and façades alike.',
    },
    produits: ['royal-vinylique-mat', 'royal-vinylique-satine', 'royal-vinylique-veloute', 'prince-vinylique', 'champion-vinylique-exterieur', 'star-vinylique-mat'],
    focus: { produit: 'royal-vinylique-mat', marque: 'ROYAL', ton: 'bleu' },
  },
  {
    rayon: 'impressions-enduits',
    sur: { fr: 'Avant la peinture', en: 'Before the paint' },
    titre: { fr: 'Impressions et enduits', en: 'Primers and fillers' },
    texte: {
      fr: 'Un mur lisse et bien fixé tient la peinture plus longtemps. Enduire, imprimer, puis peindre.',
      en: 'A smooth, well-sealed wall holds paint for longer. Fill, prime, then paint.',
    },
    produits: ['enduit-pate-77', 'fixoprim', 'enduit-pate-76', 'star-enduit-ciment'],
  },
  {
    rayon: 'glycero',
    sur: { fr: 'Pour le bois et le métal', en: 'For wood and metal' },
    titre: { fr: 'Laques glycéro', en: 'Alkyd lacquers' },
    texte: {
      fr: 'Des laques aux résines alkydes, d’aspect tendu, pour les portes, les fenêtres, les grilles et les boiseries.',
      en: 'Alkyd resin lacquers with a smooth finish, for doors, windows, grilles and woodwork.',
    },
    produits: ['royal-glycero-brillant', 'prince-glycero-brillant', 'champion-glycero-brillant', 'email-laque-brillant'],
    focus: { produit: 'royal-glycero-brillant', marque: 'ROYAL', ton: 'encre' },
  },
  {
    rayon: 'facade-deco',
    sur: { fr: 'Décorer et protéger', en: 'Decorate and protect' },
    titre: { fr: 'Revêtements de façade et déco', en: 'Façade and decorative coatings' },
    texte: {
      fr: 'Des revêtements épais, grésés ou garnissants, qui habillent la façade et la protègent du soleil et des pluies.',
      en: 'Thick, textured or filling coatings that dress the façade and shield it from sun and rain.',
    },
    // Granipro et Marmorex : visuels de pot transmis par SIPPEC le 21/12 ; Aquaflex n'a pas encore de photo
    produits: ['graffiato', 'granipro', 'marmorex', 'isoplast'],
  },
  {
    rayon: 'vernis',
    sur: { fr: 'Garder le veinage', en: 'Keep the grain' },
    titre: { fr: 'Vernis et traitement du bois', en: 'Varnishes and wood treatment' },
    texte: {
      fr: 'Vernis marins, teintés, à l’eau ou cellulosiques, pour protéger le bois sans le cacher.',
      en: 'Marine, tinted, water-based or cellulose varnishes to protect wood without hiding it.',
    },
    produits: ['vernis-marin-concentre', 'vernis-teinte', 'vernis-a-eau', 'vernis-cellulosique-brillant'],
  },
]
