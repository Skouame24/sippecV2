import type { UniversId } from './catalogue'

/*
  Scènes de chantier SIPPEC (visuels transmis le 21/12/2026, public/media/scenes) :
  - les galeries « Sur le chantier » des pages métier, chaque scène renvoyant aux produits qu'on y voit ;
  - les vues supplémentaires des fiches produit.
  Les légendes décrivent ce que montre l'image, sans chiffre ajouté. Visuels générés par IA : à valider (A-CONFIRMER.md).
*/

type T = { fr: string; en: string }

/** bande : toute la largeur ; grand : 7 colonnes ; moyen : 5 colonnes ; tiers : 4 colonnes */
export type Format = 'bande' | 'grand' | 'moyen' | 'tiers'

export type Scene = {
  src: string
  titre: T
  produits: string[]
  format: Format
  /** Cadrage de l'image dans sa tuile (object-position) */
  cadrage?: string
  /** Lien de la légende quand la scène ne montre pas un produit précis */
  lien?: { href: string; libelle: T }
}

const s = (nom: string) => `/media/scenes/${nom}.webp`

export const SCENES: Record<UniversId, { sur: T; titre: T; texte: T; scenes: Scene[] }> = {
  peinture: {
    sur: { fr: 'Sur le chantier', en: 'On site' },
    titre: { fr: 'Les peintures SIPPEC, à l’œuvre.', en: 'SIPPEC paints at work.' },
    texte: {
      fr: 'Des pièces de vie aux portails, de la façade au marquage routier : chaque scène renvoie aux produits qu’on y voit.',
      en: 'From living rooms to gates, from façades to road marking: each scene links to the products shown.',
    },
    scenes: [
      { src: s('peintres-interieur'), titre: { fr: 'Les pièces de vie, en peinture vinylique', en: 'Living spaces, in vinyl paint' }, produits: ['prince-vinylique', 'royal-vinylique-mat'], format: 'bande', cadrage: '50% 50%' },
      { src: s('portail-glycero'), titre: { fr: 'Portails et grilles, en laque glycéro', en: 'Gates and grilles, in alkyd lacquer' }, produits: ['royal-glycero-brillant', 'prince-glycero-brillant', 'champion-glycero-brillant'], format: 'grand', cadrage: '60% 50%' },
      { src: s('peintre-interieur'), titre: { fr: 'Les murs intérieurs', en: 'Interior walls' }, produits: ['royal-vinylique-mat'], format: 'moyen', cadrage: '45% 40%' },
      { src: s('facade-seaux'), titre: { fr: 'Les façades, en revêtements décoratifs', en: 'Façades, in decorative coatings' }, produits: ['graffiato', 'granipro', 'marmorex'], format: 'bande', cadrage: '60% 50%' },
      { src: s('facade-rose'), titre: { fr: 'Façades texturées, au rouleau', en: 'Textured façades, by roller' }, produits: ['graffiato'], format: 'moyen', cadrage: '55% 50%' },
      { src: s('facade-grise'), titre: { fr: 'La dernière couche d’une façade', en: 'The final coat on a façade' }, produits: ['champion-vinylique-exterieur'], format: 'grand', cadrage: '62% 50%' },
      { src: s('chantier-maison'), titre: { fr: 'Une façade neuve, avant la peinture', en: 'A new façade, before painting' }, produits: ['fixoprim', 'champion-vinylique-exterieur'], format: 'bande', cadrage: '50% 45%' },
      { src: s('renovation-enduit'), titre: { fr: 'Préparer le mur avant de peindre', en: 'Preparing the wall before painting' }, produits: ['enduit-pate-77', 'fixoprim'], format: 'moyen', cadrage: '72% 50%' },
      {
        src: s('nuancier'),
        titre: { fr: 'Choisir sa teinte', en: 'Choosing a colour' },
        produits: [],
        format: 'grand',
        cadrage: '40% 50%',
        lien: { href: '/simulateur', libelle: { fr: 'Essayer le simulateur de couleurs', en: 'Try the colour simulator' } },
      },
      { src: s('routiere-menuiserie'), titre: { fr: 'Marquage routier et boiseries', en: 'Road marking and woodwork' }, produits: ['peinture-routiere', 'vernis-marin-concentre'], format: 'bande', cadrage: '50% 50%' },
    ],
  },
  finition: {
    sur: { fr: 'Sur le chantier', en: 'On site' },
    titre: { fr: 'Plaques, plâtres et colles, posés.', en: 'Boards, plasters and adhesives, in place.' },
    texte: {
      fr: 'La plaque choisie pour la pièce, le plâtre des plafonds, la colle selon le carreau : chaque scène renvoie à son produit.',
      en: 'The board chosen for the room, plaster for ceilings, the adhesive for the tile: each scene links to its product.',
    },
    scenes: [
      { src: s('placo-cuisine'), titre: { fr: 'Cuisine : la plaque rose contre le feu', en: 'Kitchen: the pink fire-rated board' }, produits: ['plakivoire-anti-feu'], format: 'bande', cadrage: '60% 50%' },
      { src: s('plaques-standard'), titre: { fr: 'Pièces sèches', en: 'Dry rooms' }, produits: ['plakivoire-standard'], format: 'tiers', cadrage: '50% 60%' },
      { src: s('plaques-hydro'), titre: { fr: 'Pièces humides', en: 'Wet rooms' }, produits: ['plakivoire-hydro'], format: 'tiers', cadrage: '50% 60%' },
      { src: s('plaques-anti-feu'), titre: { fr: 'Protection au feu', en: 'Fire protection' }, produits: ['plakivoire-anti-feu'], format: 'tiers', cadrage: '50% 60%' },
      { src: s('placo-salle-de-bain'), titre: { fr: 'Salle d’eau : la plaque verte', en: 'Bathroom: the green board' }, produits: ['plakivoire-hydro'], format: 'grand', cadrage: '62% 50%' },
      { src: s('placo-bureau'), titre: { fr: 'Bureaux : la plaque ivoire', en: 'Offices: the ivory board' }, produits: ['plakivoire-standard'], format: 'moyen', cadrage: '70% 50%' },
      { src: s('platre-force'), titre: { fr: 'Plafonds et moulures, au plâtre', en: 'Ceilings and mouldings, in plaster' }, produits: ['platre-force', 'platre-d-ivoire'], format: 'bande', cadrage: '50% 50%' },
      { src: s('enduit-platre'), titre: { fr: 'Enduire un mur intérieur au plâtre', en: 'Plastering an interior wall' }, produits: ['platre-d-ivoire'], format: 'moyen', cadrage: '50% 45%' },
      { src: s('isocol-piscine'), titre: { fr: 'Piscines : Isocol C2', en: 'Pools: Isocol C2' }, produits: ['isocol'], format: 'grand', cadrage: '55% 50%' },
      { src: s('colles-trio'), titre: { fr: 'Trois colles à carreaux, un même chantier', en: 'Three tile adhesives, one site' }, produits: ['starcol', 'isocol', 'champion-colle'], format: 'bande', cadrage: '50% 50%' },
      { src: s('champion-colle'), titre: { fr: 'Champion Colle carrelage', en: 'Champion tile adhesive' }, produits: ['champion-colle'], format: 'grand', cadrage: '62% 50%' },
      { src: s('starcol'), titre: { fr: 'Sols intérieurs : Starcol', en: 'Indoor floors: Starcol' }, produits: ['starcol'], format: 'moyen', cadrage: '35% 50%' },
      { src: s('crepi-mascotte'), titre: { fr: 'Le Crépi, sur le chantier', en: 'Crépi, on site' }, produits: ['crepi'], format: 'bande', cadrage: '62% 50%' },
      { src: s('crepi-macons'), titre: { fr: 'Crépir le mur', en: 'Rendering the wall' }, produits: ['crepi'], format: 'grand', cadrage: '55% 50%' },
      {
        src: s('chantier-equipe'),
        titre: { fr: 'Une maison neuve, jusqu’aux finitions', en: 'A new house, down to the finishes' },
        produits: [],
        format: 'moyen',
        cadrage: '84% 45%',
        lien: { href: '/devis?metier=finition', libelle: { fr: 'Demander un devis', en: 'Request a quote' } },
      },
    ],
  },
  plasturgie: {
    sur: { fr: 'Sur le terrain', en: 'In the field' },
    titre: { fr: 'Là où l’eau commence.', en: 'Where water begins.' },
    texte: {
      fr: 'Le forage qui fait jaillir l’eau pour tout le village : chaque scène renvoie aux tubes qu’elle met en jeu.',
      en: 'The borehole that brings water to the whole village: each scene links to the pipes involved.',
    },
    scenes: [
      { src: s('fontaine-village'), titre: { fr: 'Le forage : l’eau jaillit pour tout le village', en: 'The borehole: water for the whole village' }, produits: ['tube-crepine-forage'], format: 'grand', cadrage: '50% 50%' },
      { src: s('forage-jaillissant'), titre: { fr: 'Tubes et crépines de forage', en: 'Borehole pipes and screens' }, produits: ['tube-crepine-forage'], format: 'moyen', cadrage: '50% 45%' },
    ],
  },
}

/** Vues supplémentaires des fiches produit (après le packshot) */
export const VUES_PRODUIT: Record<string, string[]> = {
  'plakivoire-standard': [s('plaques-standard'), s('placo-bureau')],
  'plakivoire-hydro': [s('plaques-hydro'), s('placo-salle-de-bain')],
  'plakivoire-anti-feu': [s('plaques-anti-feu'), s('placo-cuisine')],
  'platre-d-ivoire': [s('sacs-platre-ivoire'), s('enduit-platre'), s('platre-force')],
  'platre-force': [s('sacs-platre-force'), s('platre-force')],
  isocol: [s('isocol-piscine'), s('isocol-mosaique'), s('colles-trio')],
  starcol: [s('starcol'), s('colles-trio')],
  'champion-colle': [s('champion-colle'), s('colles-trio')],
  crepi: [s('crepi-mascotte'), s('crepi-macons')],
  'royal-glycero-brillant': [s('portail-glycero')],
  'prince-glycero-brillant': [s('portail-glycero')],
  'champion-glycero-brillant': [s('portail-glycero')],
  graffiato: [s('facade-rose'), s('facade-seaux')],
  granipro: [s('facade-seaux')],
  marmorex: [s('facade-seaux')],
  'prince-vinylique': [s('peintres-interieur'), s('gamme-royal-prince-champion')],
  'royal-vinylique-mat': [s('peintre-interieur'), s('peintres-interieur')],
  'enduit-pate-77': [s('renovation-enduit')],
  fixoprim: [s('renovation-enduit'), s('chantier-maison')],
  'champion-vinylique-exterieur': [s('facade-grise'), s('chantier-maison')],
  'peinture-routiere': [s('routiere-menuiserie')],
  'vernis-marin-concentre': [s('routiere-menuiserie')],
  'tube-crepine-forage': [s('forage-jaillissant'), s('fontaine-village')],
}
