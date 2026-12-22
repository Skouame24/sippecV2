/*
  Univers Finition (plâtres, plaques et colles), même mise en scène que les pages Peintures et
  Tubes et cuves (Sapec) : hero plein écran, « Quel ouvrage réalisez-vous ? », focus Crépi,
  mur éclaté, vitrines par famille, catalogue, gamme filtrable. Les textes reprennent les fiches
  (catalogue.ts) et la brochure « Gamme finition » (vitrine.ts) ; aucun chiffre n'est ajouté.
*/
import type { T } from '@/i18n/config'
import type { Support, Vitrine } from './peintures'

/** Le hero : déposer une vidéo dans public/media/finition/hero.mp4, elle remplace l'image toute seule */
export const HERO_FINITION = {
  image: '/media/finition/batisseurs.webp',
  /** Chantier SIPPEC de la banque d'images : le chef de chantier est à droite */
  cadrage: '72% 50%',
  /** Photo de chantier très détaillée : voile plus fort pour que le texte centré reste lisible */
  voile: 0.56,
  video: '/media/finition/hero.mp4',
  titre: { fr: 'Plâtres, plaques et colles', en: 'Plasters, boards and adhesives' } as T,
  /** Accroche de la brochure finition (diapositive finition de l'accueil) */
  devise: { fr: 'Le partenaire des grands bâtisseurs.', en: 'The partner of great builders.' } as T,
}

/** Visuels des produits : sacs détourés de la brochure, plaques dessinées pour le site (aucune photo livrée) */
export const VISUELS_FINITION: Record<string, string> = {
  'plakivoire-standard': '/media/finition/plaques/plakivoire-standard.webp',
  'plakivoire-hydro': '/media/finition/plaques/plakivoire-hydro.webp',
  'plakivoire-anti-feu': '/media/finition/plaques/plakivoire-anti-feu.webp',
  'platre-d-ivoire': '/media/finition/sacs/sac-ivoire.webp',
  'platre-force': '/media/finition/sacs/sac-force.webp',
  starcol: '/media/finition/sacs/sac-starcol.webp',
  isocol: '/media/finition/sacs/sac-isocol.webp',
  'champion-colle': '/media/finition/sacs/sac-champion.webp',
  crepi: '/media/finition/sacs/sac-crepi.webp',
}

const CHOISIR: T = { fr: 'Choisir', en: 'Choose' }
const JOINTER: T = { fr: 'Jointer', en: 'Joint' }
const PEINDRE: T = { fr: 'Peindre', en: 'Paint' }
const MONTER: T = { fr: 'Monter', en: 'Build' }
const LISSER: T = { fr: 'Lisser', en: 'Smooth' }
const DRESSER: T = { fr: 'Dresser', en: 'Level' }
const COLLER: T = { fr: 'Coller', en: 'Fix' }
const RENFORCER: T = { fr: 'Renforcer', en: 'Reinforce' }
const REBOUCHER: T = { fr: 'Reboucher', en: 'Fill' }
const MOULER: T = { fr: 'Mouler', en: 'Mould' }

/** « Quel ouvrage réalisez-vous ? » : l'ouvrage, étape par étape, avec les produits SIPPEC des trois métiers */
export const OUVRAGES: Support[] = [
  {
    id: 'cloisons',
    nom: { fr: 'Cloisons et plafonds', en: 'Partitions and ceilings' },
    question: { fr: 'Pièce sèche, salle d’eau, local à protéger', en: 'Dry room, bathroom, fire-rated room' },
    image: '/media/finition/scenes/cloisons.webp',
    texte: {
      fr: 'Une plaque Plakivoire choisie selon la pièce, des joints au plâtre, puis la peinture SIPPEC : la cloison se termine avec une seule marque.',
      en: 'A Plakivoire board chosen for the room, plaster joints, then SIPPEC paint: the partition is finished with a single brand.',
    },
    couches: [
      {
        role: CHOISIR,
        texte: { fr: 'La plaque selon la pièce : ivoire, verte contre l’humidité, rose contre le feu', en: 'The board for the room: ivory, green against moisture, pink against fire' },
        produits: ['plakivoire-standard', 'plakivoire-hydro', 'plakivoire-anti-feu'],
      },
      {
        role: JOINTER,
        texte: { fr: 'Reboucher et jointoyer', en: 'Fill and joint' },
        produits: ['platre-d-ivoire'],
      },
      {
        role: PEINDRE,
        texte: { fr: 'Imprimer, puis peindre', en: 'Prime, then paint' },
        produits: ['fixoprim', 'royal-vinylique-mat'],
      },
    ],
  },
  {
    id: 'murs',
    nom: { fr: 'Murs maçonnés', en: 'Masonry walls' },
    question: { fr: 'Briques, parpaings, béton', en: 'Bricks, blocks, concrete' },
    image: '/media/finition/scenes/murs.webp',
    texte: {
      fr: 'Le mur du chantier, couche par couche : crépi, enduit de lissage, impression et peinture, tous fabriqués par SIPPEC.',
      en: 'The site wall, coat by coat: render, smoothing filler, primer and paint, all made by SIPPEC.',
    },
    couches: [
      {
        role: MONTER,
        texte: { fr: 'Monter et crépir, sans sable à apporter', en: 'Build and render, with no sand to bring' },
        produits: ['crepi'],
      },
      {
        role: LISSER,
        texte: { fr: 'Enduit de lissage, puis ponçage', en: 'Smoothing filler, then sanding' },
        produits: ['enduit-pate-77'],
      },
      {
        role: PEINDRE,
        texte: { fr: 'Imprimer, puis peindre', en: 'Prime, then paint' },
        produits: ['fixoprim', 'royal-vinylique-mat'],
      },
    ],
  },
  {
    id: 'carrelage',
    nom: { fr: 'Carrelage, murs et sols', en: 'Tiling, walls and floors' },
    question: { fr: 'Cuisine, salle de bain, terrasse, piscine', en: 'Kitchen, bathroom, terrace, pool' },
    image: '/media/finition/scenes/carrelage.webp',
    texte: {
      fr: 'La colle suit le carreau : C1 pour les carreaux courants, C2 améliorée et anti-affaissement pour les marbres et les piscines.',
      en: 'The adhesive follows the tile: C1 for standard tiles, improved slip-resistant C2 for marble and pools.',
    },
    couches: [
      {
        role: DRESSER,
        texte: { fr: 'Un support plan, crépi si besoin', en: 'A flat substrate, rendered if needed' },
        produits: ['crepi'],
      },
      {
        role: COLLER,
        texte: { fr: 'Carreaux courants, murs et sols', en: 'Standard tiles, walls and floors' },
        produits: ['starcol', 'champion-colle'],
      },
      {
        role: RENFORCER,
        texte: { fr: 'Marbres et piscines : colle améliorée C2', en: 'Marble and pools: improved C2 adhesive' },
        produits: ['isocol'],
      },
    ],
  },
  {
    id: 'moulures',
    nom: { fr: 'Rebouchages et moulures', en: 'Filling and mouldings' },
    question: { fr: 'Fissures, trous, corniches, rosaces', en: 'Cracks, holes, cornices, ceiling roses' },
    image: '/media/finition/scenes/moulures.webp',
    texte: {
      fr: 'Combler fissures et trous, ou réaliser corniches, rosaces et moulages fins, puis peindre par-dessus.',
      en: 'Fill cracks and holes, or make cornices, ceiling roses and fine mouldings, then paint over them.',
    },
    couches: [
      {
        role: REBOUCHER,
        texte: { fr: 'Combler fissures et trous', en: 'Fill cracks and holes' },
        produits: ['platre-d-ivoire', 'platre-force'],
      },
      {
        role: MOULER,
        texte: { fr: 'Mouler et sceller : plâtre extra fin', en: 'Mould and seal: extra-fine plaster' },
        produits: ['platre-force'],
      },
      {
        role: PEINDRE,
        texte: { fr: 'Imprimer, puis peindre', en: 'Prime, then paint' },
        produits: ['fixoprim', 'royal-vinylique-mat'],
      },
    ],
  },
]

/** Vitrines par famille du catalogue (l'ordre du chantier : cloisonner, lisser, carreler) */
export const VITRINES_FINITION: (Vitrine & { famille: string })[] = [
  {
    rayon: 'plaques',
    famille: 'Plaques de plâtre',
    sur: { fr: 'Cloisonner', en: 'Partition' },
    titre: { fr: 'Les plaques Plakivoire', en: 'Plakivoire boards' },
    texte: {
      fr: 'Trois plaques BA13 de 12,5 mm au format 1 200 × 2 400 mm, une par contrainte. La couleur du parement dit laquelle.',
      en: 'Three 12.5 mm BA13 boards, 1,200 × 2,400 mm, one for each demand. The facing colour tells you which.',
    },
    produits: ['plakivoire-standard', 'plakivoire-hydro', 'plakivoire-anti-feu'],
  },
  {
    rayon: 'platres',
    famille: 'Plâtres',
    sur: { fr: 'Lisser et mouler', en: 'Smooth and mould' },
    titre: { fr: 'Les plâtres', en: 'Plasters' },
    texte: {
      fr: 'Combler fissures et trous, jointoyer les plaques, ou réaliser corniches, rosaces et moulages fins.',
      en: 'Fill cracks and holes, joint the boards, or make cornices, ceiling roses and fine mouldings.',
    },
    produits: ['platre-d-ivoire', 'platre-force'],
  },
  {
    rayon: 'colles',
    famille: 'Colles à carrelage',
    sur: { fr: 'Carreler', en: 'Tile' },
    titre: { fr: 'Les colles à carreaux', en: 'Tile adhesives' },
    texte: {
      fr: 'Trois colles ciment conformes à la norme EN 12004, des carreaux courants aux marbres et aux piscines.',
      en: 'Three cement adhesives to EN 12004, from standard tiles to marble and pools.',
    },
    produits: ['starcol', 'champion-colle', 'isocol'],
  },
]

/** Le focus produit, juste après le guide : le Crépi, premier geste du chantier */
export const FOCUS_FINITION = { produit: 'crepi', marque: 'CRÉPI', ton: 'encre' as const }
