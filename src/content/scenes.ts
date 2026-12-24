import type { UniversId } from './catalogue'

/*
  Scènes de chantier SIPPEC (visuels transmis le 21/12/2026, public/media/scenes) :
  - les galeries « Sur le chantier » des pages métier, chaque scène renvoyant aux produits qu'on y voit ;
  - les vues supplémentaires des fiches produit.
  Les légendes décrivent ce que montre l'image, sans chiffre ajouté. Visuels générés par IA : à valider (A-CONFIRMER.md).
*/

type T = { fr: string; en: string }

/** Une photo du chapitre, avec ce qu'elle montre */
export type Scene = {
  src: string
  titre: T
  /** Cadrage de l'image dans son cadre (object-position) */
  cadrage?: string
}

/** Un chapitre du chantier : un besoin, ses photos, les produits qui y répondent */
export type Chapitre = {
  id: string
  titre: T
  texte: T
  scenes: Scene[]
  produits: string[]
  /** Action du chapitre quand il ne montre pas de produit précis */
  lien?: { href: string; libelle: T }
}

const s = (nom: string) => `/media/scenes/${nom}.webp`

/*
  Les chapitres suivent l'ordre d'un chantier (préparer, poser, finir). Les textes décrivent l'usage,
  repris des fiches et des légendes de la brochure, sans chiffre ajouté.
*/
export const SCENES: Record<UniversId, { sur: T; titre: T; texte: T; chapitres: Chapitre[] }> = {
  peinture: {
    sur: { fr: 'Sur le chantier', en: 'On site' },
    titre: { fr: 'Du mur brut à la dernière couche.', en: 'From bare wall to final coat.' },
    texte: {
      fr: 'Choisissez l’ouvrage : vous voyez le chantier, puis les produits SIPPEC à utiliser, avec leur fiche.',
      en: 'Choose the job: you see the site, then the SIPPEC products to use, with their data sheet.',
    },
    chapitres: [
      {
        id: 'preparer',
        titre: { fr: 'Préparer le mur', en: 'Prepare the wall' },
        texte: {
          fr: 'Fixer le support, reboucher et lisser, puis peindre : la peinture tient d’abord grâce à ce qu’il y a dessous.',
          en: 'Seal the surface, fill and smooth, then paint: paint holds first thanks to what lies beneath.',
        },
        scenes: [
          { src: s('renovation-enduit'), titre: { fr: 'Enduire un mur fissuré', en: 'Skimming a cracked wall' }, cadrage: '72% 50%' },
          { src: s('chantier-maison'), titre: { fr: 'Une façade neuve, avant la peinture', en: 'A new façade, before painting' }, cadrage: '50% 45%' },
        ],
        produits: ['fixoprim', 'enduit-pate-77'],
      },
      {
        id: 'interieur',
        titre: { fr: 'Les murs intérieurs', en: 'Interior walls' },
        texte: {
          fr: 'Salons, chambres, bureaux : une peinture vinylique, mate ou veloutée, selon la pièce et l’entretien voulu.',
          en: 'Living rooms, bedrooms, offices: a vinyl paint, matt or satin, depending on the room and the upkeep wanted.',
        },
        scenes: [
          { src: s('peintres-interieur'), titre: { fr: 'Les pièces de vie', en: 'Living spaces' }, cadrage: '50% 50%' },
          { src: s('peintre-interieur'), titre: { fr: 'La couleur d’un mur', en: 'A wall’s colour' }, cadrage: '45% 40%' },
        ],
        produits: ['royal-vinylique-mat', 'royal-vinylique-veloute', 'prince-vinylique', 'star-vinylique-mat'],
      },
      {
        id: 'facades',
        titre: { fr: 'Les façades', en: 'Façades' },
        texte: {
          fr: 'Une peinture d’extérieur pour la dernière couche, ou un revêtement décoratif pour donner du relief à la façade.',
          en: 'An exterior paint for the final coat, or a decorative coating to give the façade texture.',
        },
        scenes: [
          { src: s('facade-grise'), titre: { fr: 'La dernière couche d’une façade', en: 'The final coat on a façade' }, cadrage: '62% 50%' },
          { src: s('facade-rose'), titre: { fr: 'Une façade texturée', en: 'A textured façade' }, cadrage: '55% 50%' },
          { src: s('facade-seaux'), titre: { fr: 'Les revêtements décoratifs', en: 'Decorative coatings' }, cadrage: '60% 50%' },
        ],
        produits: ['champion-vinylique-exterieur', 'graffiato', 'granipro', 'marmorex'],
      },
      {
        id: 'bois-metal',
        titre: { fr: 'Portails et boiseries', en: 'Gates and woodwork' },
        texte: {
          fr: 'Une laque glycéro sur le métal des portails et des grilles, un vernis sur le bois.',
          en: 'An alkyd lacquer on metal gates and grilles, a varnish on wood.',
        },
        scenes: [
          { src: s('portail-glycero'), titre: { fr: 'Un portail en laque glycéro', en: 'A gate in alkyd lacquer' }, cadrage: '60% 50%' },
          { src: s('routiere-menuiserie'), titre: { fr: 'L’atelier de menuiserie', en: 'The joinery workshop' }, cadrage: '88% 50%' },
        ],
        produits: ['royal-glycero-brillant', 'prince-glycero-brillant', 'champion-glycero-brillant', 'vernis-marin-concentre'],
      },
      {
        id: 'routes',
        titre: { fr: 'Le marquage routier', en: 'Road marking' },
        texte: {
          fr: 'Lignes de chaussée, passages piétons et parkings : une peinture faite pour le passage des véhicules.',
          en: 'Road lines, pedestrian crossings and car parks: a paint made for traffic.',
        },
        scenes: [{ src: s('routiere-menuiserie'), titre: { fr: 'Le marquage d’une route', en: 'Marking a road' }, cadrage: '12% 50%' }],
        produits: ['peinture-routiere'],
      },
      {
        id: 'teinte',
        titre: { fr: 'Choisir sa teinte', en: 'Choose a colour' },
        texte: {
          fr: 'Essayez les teintes sur une pièce ou une façade avant d’acheter, puis demandez votre devis.',
          en: 'Try colours on a room or a façade before buying, then ask for your quote.',
        },
        scenes: [{ src: s('nuancier'), titre: { fr: 'Le nuancier', en: 'The colour chart' }, cadrage: '40% 50%' }],
        produits: [],
        lien: { href: '/simulateur', libelle: { fr: 'Essayer le simulateur de couleurs', en: 'Try the colour simulator' } },
      },
    ],
  },
  finition: {
    sur: { fr: 'Sur le chantier', en: 'On site' },
    titre: { fr: 'De la cloison au carrelage.', en: 'From partition to tiling.' },
    texte: {
      fr: 'Choisissez l’ouvrage : vous voyez le chantier, puis les plaques, plâtres et colles SIPPEC à utiliser, avec leur fiche.',
      en: 'Choose the job: you see the site, then the SIPPEC boards, plasters and adhesives to use, with their data sheet.',
    },
    chapitres: [
      {
        id: 'cloisons',
        titre: { fr: 'Cloisons et plafonds', en: 'Partitions and ceilings' },
        texte: {
          fr: 'Une plaque Plakivoire par pièce : la standard pour les pièces sèches, la verte pour les pièces d’eau, la rose pour la protection au feu.',
          en: 'One Plakivoire board per room: standard for dry rooms, green for wet rooms, pink for fire protection.',
        },
        scenes: [
          { src: s('placo-bureau'), titre: { fr: 'Bureaux : la plaque ivoire', en: 'Offices: the ivory board' }, cadrage: '70% 50%' },
          { src: s('placo-salle-de-bain'), titre: { fr: 'Salle d’eau : la plaque verte', en: 'Bathroom: the green board' }, cadrage: '62% 50%' },
          { src: s('placo-cuisine'), titre: { fr: 'Cuisine : la plaque rose', en: 'Kitchen: the pink board' }, cadrage: '60% 50%' },
        ],
        produits: ['plakivoire-standard', 'plakivoire-hydro', 'plakivoire-anti-feu'],
      },
      {
        id: 'platres',
        titre: { fr: 'Plâtres et moulures', en: 'Plasters and mouldings' },
        texte: {
          fr: 'Des plâtres de construction pour enduire, reboucher et jointoyer, et pour réaliser les moulures des plafonds.',
          en: 'Building plasters to skim, fill and joint, and to make ceiling mouldings.',
        },
        scenes: [
          { src: s('platre-force'), titre: { fr: 'Plafonds et moulures, au plâtre', en: 'Ceilings and mouldings, in plaster' }, cadrage: '50% 50%' },
          { src: s('enduit-platre'), titre: { fr: 'Enduire un mur intérieur', en: 'Plastering an interior wall' }, cadrage: '50% 40%' },
        ],
        produits: ['platre-d-ivoire', 'platre-force'],
      },
      {
        id: 'carrelage',
        titre: { fr: 'Le carrelage', en: 'Tiling' },
        texte: {
          fr: 'Une colle ciment selon le carreau et le support, des sols intérieurs jusqu’aux piscines.',
          en: 'A cement adhesive chosen for the tile and the surface, from indoor floors to swimming pools.',
        },
        scenes: [
          { src: s('colles-trio'), titre: { fr: 'Trois colles, un même chantier', en: 'Three adhesives, one site' }, cadrage: '50% 50%' },
          { src: s('starcol'), titre: { fr: 'Sols intérieurs : Starcol', en: 'Indoor floors: Starcol' }, cadrage: '35% 50%' },
          { src: s('isocol-piscine'), titre: { fr: 'Piscines : Isocol C2', en: 'Pools: Isocol C2' }, cadrage: '55% 50%' },
          { src: s('champion-colle'), titre: { fr: 'Champion Colle carrelage', en: 'Champion tile adhesive' }, cadrage: '62% 50%' },
        ],
        produits: ['starcol', 'isocol', 'champion-colle'],
      },
      {
        id: 'crepi',
        titre: { fr: 'Le crépi des murs', en: 'Rendering walls' },
        texte: {
          fr: 'Le ciment de crépissage et de montage, pour monter et enduire les murs en parpaing.',
          en: 'Rendering and bricklaying cement, to build and render block walls.',
        },
        scenes: [
          { src: s('crepi-macons'), titre: { fr: 'Crépir le mur', en: 'Rendering the wall' }, cadrage: '55% 50%' },
          { src: s('crepi-mascotte'), titre: { fr: 'Le Crépi, sur le chantier', en: 'Crépi, on site' }, cadrage: '62% 50%' },
        ],
        produits: ['crepi'],
      },
      {
        id: 'maison',
        titre: { fr: 'Toute la maison', en: 'The whole house' },
        texte: {
          fr: 'Cloisons, plâtres, colles et crépi pour un même chantier : décrivez-le, un commercial vous répond sous 24 heures ouvrées.',
          en: 'Partitions, plasters, adhesives and render for one site: describe it, a sales rep answers within 24 working hours.',
        },
        scenes: [{ src: s('chantier-equipe'), titre: { fr: 'Une maison neuve, jusqu’aux finitions', en: 'A new house, down to the finishes' }, cadrage: '70% 45%' }],
        produits: [],
        lien: { href: '/devis?metier=finition', libelle: { fr: 'Demander un devis', en: 'Request a quote' } },
      },
    ],
  },
  plasturgie: {
    sur: { fr: 'Sur le terrain', en: 'In the field' },
    titre: { fr: 'Là où l’eau commence.', en: 'Where water begins.' },
    texte: {
      fr: 'Le forage qui fait jaillir l’eau pour tout le village, et les tubes qu’il met en jeu.',
      en: 'The borehole that brings water to the whole village, and the pipes involved.',
    },
    chapitres: [
      {
        id: 'forage',
        titre: { fr: 'Le forage', en: 'The borehole' },
        texte: {
          fr: 'Tubes et crépines de forage en PVC : l’eau souterraine remonte propre, sans corrosion.',
          en: 'PVC borehole casings and screens: groundwater comes up clean, with no corrosion.',
        },
        scenes: [
          { src: s('fontaine-village'), titre: { fr: 'L’eau jaillit pour tout le village', en: 'Water for the whole village' }, cadrage: '50% 50%' },
          { src: s('forage-jaillissant'), titre: { fr: 'Tubes et crépines de forage', en: 'Borehole pipes and screens' }, cadrage: '50% 45%' },
        ],
        produits: ['tube-crepine-forage'],
      },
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
