/*
  Vitrine SIPPEC : les textes d'accroche et la présentation des univers (refonte du 19/12/2026).
  Ton : celui des brochures SIPPEC, court, positif, orienté bénéfice. Les accroches reprennent
  mot pour mot celles des brochures quand elles existent (« L'eau, une richesse… », « Protéger, durer,
  embellir », « +1500 teintes, donnez des couleurs à vos projets ! »). Les cotes viennent des brochures
  « Solutions de gestion de l'eau » et « Gamme peinture » et des fiches techniques.
  En production : une collection « Accueil » du back-office, éditable par le service communication.
*/
import type { T } from '@/i18n/config'
import type { UniversId } from './catalogue'

/** Nom commercial de chaque univers, tel qu'il s'affiche dans la navigation */
export const LIBELLE: Record<UniversId, T> = {
  plasturgie: { fr: 'Tubes et cuves', en: 'Pipes and tanks' },
  peinture: { fr: 'Peintures', en: 'Paints' },
  finition: { fr: 'Plâtres et colles', en: 'Plasters and adhesives' },
}

/** Accroche de chaque univers (reprise des brochures quand elle existe) */
export const ACCROCHE: Record<UniversId, T> = {
  plasturgie: { fr: 'L’eau, une richesse. Sa distribution, notre engagement.', en: 'Water is precious. Delivering it is our commitment.' },
  peinture: { fr: 'Protéger. Durer. Embellir.', en: 'Protect. Last. Beautify.' },
  finition: { fr: 'Des murs droits, des plafonds nets, des carrelages qui tiennent.', en: 'Straight walls, clean ceilings, tiles that stay put.' },
}

/** Visuel doux de chaque univers (menu, cartes) */
export const VISUEL: Record<UniversId, string> = {
  plasturgie: '/media/pages/accueil/sippec-about-plasturgie.webp',
  peinture: '/media/pages/accueil/sippec-about-peinture.webp',
  finition: '/media/finition/compo/gamme-claire.webp',
}

/** Couleur d'accent de chaque univers */
export const TEINTE: Record<UniversId, string> = {
  plasturgie: '#008CC8',
  peinture: '#F15E22',
  finition: '#A98657',
}

export type Application = { id: string; nom: T; texte: T; cote: T; image: string; produit: string }

/** L'eau, de la nappe au robinet : les cinq usages de la brochure « Solutions de gestion de l'eau » */
export const APPLICATIONS_EAU: Application[] = [
  {
    id: 'potable',
    nom: { fr: 'Eau potable', en: 'Drinking water' },
    texte: { fr: 'Tubes PVC-U pression et PEHD, certifiés de qualité alimentaire.', en: 'PVC-U pressure and HDPE pipes, certified food-grade.' },
    cote: { fr: 'PN6 à PN25', en: 'PN6 to PN25' },
    image: '/media/catalogue/section/73/sippec-adduction-distribution-eau-potable.webp',
    produit: 'pvc-u-pression',
  },
  {
    id: 'forage',
    nom: { fr: 'Forage', en: 'Boreholes' },
    texte: { fr: 'Tubes et crépines pour capter les eaux souterraines.', en: 'Casings and screens to tap groundwater.' },
    cote: { fr: 'Ø 110 à Ø 400', en: 'Ø 110 to Ø 400' },
    image: '/media/tubes/scenes/forage-produit.webp',
    produit: 'tube-crepine-forage',
  },
  {
    id: 'assainissement',
    nom: { fr: 'Assainissement', en: 'Sewerage' },
    texte: { fr: 'Collecteurs enterrés pour les voiries et les eaux usées.', en: 'Buried sewers for roads and waste water.' },
    cote: { fr: 'CR2 à CR8', en: 'CR2 to CR8' },
    image: '/media/catalogue/section/88/tube-pvc-assainissement-sippec.webp',
    produit: 'pvc-u-assainissement',
  },
  {
    id: 'evacuation',
    nom: { fr: 'Évacuation', en: 'Drainage' },
    texte: { fr: 'Eaux usées et eaux de pluie, de la maison au regard.', en: 'Waste and rain water, from the house to the manhole.' },
    cote: { fr: 'Ø 20 à Ø 200', en: 'Ø 20 to Ø 200' },
    image: '/media/catalogue/section/86/eau-pluviales.webp',
    produit: 'pvc-u-evacuation',
  },
  {
    id: 'stockage',
    nom: { fr: 'Stockage', en: 'Storage' },
    texte: { fr: 'Cuves Roto et fosses septiques en polyéthylène, stabilisées contre les UV.', en: 'Roto tanks and septic tanks in UV-stabilised polyethylene.' },
    cote: { fr: 'Cuves et fosses', en: 'Tanks and septic tanks' },
    image: '/media/catalogue/section/100/roto-cuve-fond.webp',
    produit: 'roto-cuve',
  },
]

export type Rayon = {
  id: string
  nom: T
  image: string
  familles: string[]
  produitsComplementaires: string[]
  produitsExclus: string[]
}

/** Les catégories de la brochure « Gamme peinture », dans son ordre de présentation */
export const RAYONS_PEINTURE: Rayon[] = [
  {
    id: 'impressions-enduits',
    nom: { fr: 'Impressions et enduits', en: 'Primers and fillers' },
    image: '/media/catalogue/section/17/impressions.webp',
    familles: ['Préparation des fonds'],
    produitsComplementaires: ['anti-rouille-primaire'],
    produitsExclus: [],
  },
  {
    id: 'eau',
    nom: { fr: 'Peintures à eau', en: 'Water-based paints' },
    image: '/media/peinture/scenes/murs.webp',
    familles: ['Peintures murales'],
    produitsComplementaires: [],
    produitsExclus: [],
  },
  {
    id: 'glycero',
    nom: { fr: 'Peintures glycéros', en: 'Alkyd paints' },
    image: '/media/catalogue/section/20/peinture-glycero.webp',
    familles: ['Laques glycéro'],
    produitsComplementaires: [],
    produitsExclus: [],
  },
  {
    id: 'vernis',
    nom: { fr: 'Vernis', en: 'Varnishes' },
    image: '/media/catalogue/section/23/teinte-a-vernis.webp',
    familles: ['Bois'],
    produitsComplementaires: [],
    produitsExclus: ['colle-a-bois', 'traitement-des-bois'],
  },
  {
    id: 'facade-deco',
    nom: { fr: 'Revêtements de façade et déco', en: 'Façade coatings and decorative finishes' },
    image: '/media/peinture/scenes/facades.webp',
    familles: ['Revêtements de façade'],
    produitsComplementaires: [],
    produitsExclus: [],
  },
  {
    id: 'divers',
    nom: { fr: 'Diluants et produits divers', en: 'Thinners and other products' },
    image: '/media/catalogue/section/104/colorants.webp',
    familles: ['Métal et voirie', 'Chimie et spécialités'],
    produitsComplementaires: ['colle-a-bois', 'traitement-des-bois'],
    produitsExclus: ['anti-rouille-primaire'],
  },
]

/** Les produits phares de la finition */
export const PHARES_FINITION: { produit: string; texte: T }[] = [
  { produit: 'plakivoire-standard', texte: { fr: 'Plaques BA13 standard, hydro et anti-feu, pour cloisons et plafonds.', en: 'Standard, moisture and fire BA13 boards for partitions and ceilings.' } },
  { produit: 'platre-d-ivoire', texte: { fr: 'Plâtres de construction pour enduire, reboucher et jointoyer.', en: 'Building plasters to skim, fill and joint.' } },
  { produit: 'starcol', texte: { fr: 'Colles ciment pour carrelages, marbres et piscines.', en: 'Cement adhesives for tiles, marble and pools.' } },
]

/* ── Accueil cinématique (retours du 19/12/2026, 2e passage) ──────────────────────── */

export type Diapo = {
  id: UniversId
  /** Ton du visuel : texte blanc sur image sombre, ou texte encre sur image claire */
  ton: 'sombre' | 'clair'
  titre: [T, T]
  texte: T
  video?: string
  image: string
  cadrage?: string
}

/** Les trois diapositives du grand écran d'accueil, une par univers, accroches des brochures */
export const DIAPOS: Diapo[] = [
  {
    id: 'plasturgie',
    ton: 'sombre',
    titre: [
      { fr: 'L’eau, une richesse.', en: 'Water is precious.' },
      { fr: 'Sa distribution, notre engagement.', en: 'Delivering it is our commitment.' },
    ],
    texte: {
      fr: 'Tubes PVC et PEHD, crépines de forage, cuves Roto : du forage au robinet, chaque goutte arrive.',
      en: 'PVC and HDPE pipes, borehole screens, Roto tanks: from borehole to tap, every drop gets there.',
    },
    video: '/media/intro/pvc.mp4',
    image: '/media/intro/pvc.jpg',
    cadrage: '60% 50%',
  },
  {
    id: 'peinture',
    ton: 'clair',
    titre: [
      { fr: 'Protéger. Durer.', en: 'Protect. Last.' },
      { fr: 'Embellir.', en: 'Beautify.' },
    ],
    texte: {
      fr: 'Royal, Prince, Champion, Star : des peintures faites pour le soleil et les pluies, teintées à la machine.',
      en: 'Royal, Prince, Champion, Star: paints made for sun and rain, tinted by machine.',
    },
    video: '/media/intro/peinture.mp4',
    image: '/media/intro/peinture.jpg',
    cadrage: '70% 50%',
  },
  {
    id: 'finition',
    ton: 'sombre',
    titre: [
      { fr: 'Le partenaire', en: 'The partner' },
      { fr: 'des grands bâtisseurs.', en: 'of great builders.' },
    ],
    texte: {
      fr: 'Plaques Plakivoire, plâtres, colles à carreaux et crépi : préparer, poser, protéger, valoriser.',
      en: 'Plakivoire boards, plasters, tile adhesives and render: prepare, lay, protect, enhance.',
    },
    image: '/media/finition/compo/hero-finition.webp',
    /** La gamme posée sur fond encre : produits à droite, texte à gauche */
    cadrage: '82% 50%',
  },
]

export type Etape = { id: string; verbe: T; titre: T; texte: T; cote: T; image: string; produit: string }

/** Le voyage de l'eau, raconté au défilement : de la nappe à la station */
export const VOYAGE_EAU: Etape[] = [
  {
    id: 'forage',
    verbe: { fr: 'Capter', en: 'Tap' },
    titre: { fr: 'Aller chercher l’eau sous terre.', en: 'Reach the water underground.' },
    texte: { fr: 'Tubes et crépines de forage en PVC : l’eau souterraine remonte propre, sans corrosion.', en: 'PVC borehole casings and screens: groundwater comes up clean, with no corrosion.' },
    cote: { fr: 'Ø 110 à Ø 400', en: 'Ø 110 to Ø 400' },
    image: '/media/tubes/scenes/forage-produit.webp',
    produit: 'tube-crepine-forage',
  },
  {
    id: 'potable',
    verbe: { fr: 'Distribuer', en: 'Distribute' },
    titre: { fr: 'La porter jusqu’au robinet.', en: 'Carry it to the tap.' },
    texte: { fr: 'Tubes PVC-U pression et PEHD pour les réseaux d’eau potable, de PN6 à PN25.', en: 'PVC-U pressure and HDPE pipes for drinking water networks, PN6 to PN25.' },
    cote: { fr: 'PN6 à PN25', en: 'PN6 to PN25' },
    image: '/media/catalogue/section/73/sippec-adduction-distribution-eau-potable.webp',
    produit: 'pvc-u-pression',
  },
  {
    id: 'stockage',
    verbe: { fr: 'Stocker', en: 'Store' },
    titre: { fr: 'La garder en réserve.', en: 'Keep it in reserve.' },
    texte: { fr: 'Cuves Roto en polyéthylène stabilisé contre les UV, pour la maison comme pour le chantier.', en: 'Roto tanks in UV-stabilised polyethylene, for homes and building sites.' },
    cote: { fr: 'Cuves et fosses', en: 'Tanks and septic tanks' },
    image: '/media/catalogue/section/100/roto-cuve-fond.webp',
    produit: 'roto-cuve',
  },
  {
    id: 'evacuation',
    verbe: { fr: 'Évacuer', en: 'Drain' },
    titre: { fr: 'Éloigner les eaux usées et de pluie.', en: 'Carry away waste and rain water.' },
    texte: { fr: 'Tubes PVC d’évacuation, de la gouttière et de la salle de bain jusqu’au regard.', en: 'PVC drainage pipes, from gutter and bathroom to the manhole.' },
    cote: { fr: 'Ø 20 à Ø 200', en: 'Ø 20 to Ø 200' },
    image: '/media/catalogue/section/86/eau-pluviales.webp',
    produit: 'pvc-u-evacuation',
  },
  {
    id: 'assainissement',
    verbe: { fr: 'Assainir', en: 'Treat' },
    titre: { fr: 'Rendre la ville plus saine.', en: 'Make the city healthier.' },
    texte: { fr: 'Collecteurs PVC enterrés pour les voiries et les réseaux d’eaux usées.', en: 'Buried PVC sewers for roads and waste water networks.' },
    cote: { fr: 'CR2 à CR8', en: 'CR2 to CR8' },
    image: '/media/catalogue/section/88/tube-pvc-assainissement-sippec.webp',
    produit: 'pvc-u-assainissement',
  },
]

export type MarquePeinture = { id: string; nom: string; couleur: string; encre: string; logo: string; produit: string; promesse: T; image?: string }

/** Les quatre marques de peinture, avec la couleur de leur seau */
export const MARQUES_PEINTURE: MarquePeinture[] = [
  { id: 'royal', nom: 'Royal', couleur: '#F26A1B', encre: '#ffffff', logo: '/marques/royal.webp', produit: 'royal-vinylique-mat', image: '/produits/royal-vinylique-mat-detoure.webp', promesse: { fr: 'Le mat profond, dedans comme dehors.', en: 'Deep matt, indoors and out.' } },
  { id: 'prince', nom: 'Prince', couleur: '#1E5BB8', encre: '#ffffff', logo: '/marques/prince.webp', produit: 'prince-vinylique', promesse: { fr: 'Facile à poser, sec en un rien de temps.', en: 'Easy to apply, dry in no time.' } },
  { id: 'champion', nom: 'Champion', couleur: '#2FA043', encre: '#ffffff', logo: '/marques/champion.webp', produit: 'champion-vinylique-exterieur', promesse: { fr: 'Le vrai blanc qui dure.', en: 'The true white that lasts.' } },
  { id: 'star', nom: 'Star', couleur: '#F7C928', encre: '#0e1a2b', logo: '/marques/star.webp', produit: 'star-vinylique-mat', promesse: { fr: 'Le mat de tous les jours, en intérieur.', en: 'Everyday matt for interiors.' } },
]

export type ProduitFinition = { nom: string; detail: T; produit: string; couleur: string; encre?: string; image?: string; points?: T[] }
export type CategorieFinition = { id: string; nom: T; bande: string; texte: T; photo: string; produits: ProduitFinition[] }

/** La gamme finition, telle que la brochure « Gamme finition » la range */
export const GAMME_FINITION: CategorieFinition[] = [
  {
    id: 'plaques',
    nom: { fr: 'Plaques de plâtre', en: 'Plasterboards' },
    bande: '#2A9DAA',
    texte: { fr: 'Créer les cloisons, plafonds et doublages selon les contraintes de chaque local.', en: 'Build partitions, ceilings and linings to suit the demands of each room.' },
    photo: '/media/finition/compo/cloisons.webp',
    produits: [
      {
        nom: 'Plakivoire Standard BA13',
        detail: { fr: 'Pièces sèches : salons, chambres, bureaux.', en: 'Dry rooms: living rooms, bedrooms, offices.' },
        produit: 'plakivoire-standard',
        couleur: '#E6DCC6',
        encre: '#5b4a2e',
        points: [
          { fr: 'Pose facile et rapide', en: 'Quick, easy installation' },
          { fr: 'Finition lisse et esthétique', en: 'Smooth, attractive finish' },
        ],
      },
      {
        nom: 'Plakivoire Hydro BA13',
        detail: { fr: 'Âme et parements traités contre l’humidité.', en: 'Core and facings treated against moisture.' },
        produit: 'plakivoire-hydro',
        couleur: '#A9CDB4',
        encre: '#1f4d33',
        points: [
          { fr: 'Haute résistance à l’humidité', en: 'High moisture resistance' },
          { fr: 'Salles d’eau et cuisines', en: 'Bathrooms and kitchens' },
        ],
      },
      {
        nom: 'Plakivoire Anti-feu BA13',
        detail: { fr: 'Ouvrages qui exigent un degré coupe-feu.', en: 'Work that requires a fire rating.' },
        produit: 'plakivoire-anti-feu',
        couleur: '#EDB3B5',
        encre: '#6b2430',
        points: [
          { fr: 'Sécurité incendie renforcée', en: 'Enhanced fire safety' },
          { fr: 'Durable et conforme', en: 'Durable and compliant' },
        ],
      },
    ],
  },
  {
    id: 'platres',
    nom: { fr: 'Gamme plâtre', en: 'Plasters' },
    bande: '#2F5FAE',
    texte: {
      fr: 'Combler fissures et trous, ou réaliser corniches, rosaces et moulages fins.',
      en: 'Fill cracks and holes, or make cornices, ceiling roses and fine mouldings.',
    },
    photo: '/media/finition/compo/moulures.webp',
    produits: [
      { nom: 'Plâtre d’Ivoire', detail: { fr: 'Plâtre de construction, en intérieur.', en: 'Building plaster, for interiors.' }, produit: 'platre-d-ivoire', couleur: '#F3D9CB', image: '/media/finition/sacs/sac-ivoire.webp' },
      { nom: 'Plâtre Force', detail: { fr: 'Extra fin, facile à appliquer. Sac de 40 kg.', en: 'Extra fine, easy to apply. 40 kg bag.' }, produit: 'platre-force', couleur: '#F6DDBE', image: '/media/finition/sacs/sac-force.webp' },
    ],
  },
  {
    id: 'colles',
    nom: { fr: 'Colles à carreaux', en: 'Tile adhesives' },
    bande: '#9E2A35',
    texte: { fr: 'Des solutions pensées pour une pose régulière, durable et adaptée à chaque besoin.', en: 'Solutions designed for even, lasting tiling suited to every need.' },
    photo: '/media/finition/compo/colles.webp',
    produits: [
      { nom: 'Isocol C2', detail: { fr: 'Améliorée, anti-affaissement : carrelage, marbre, piscine.', en: 'Improved, slip-resistant: tiles, marble, pools.' }, produit: 'isocol', couleur: '#F6D3D0', image: '/media/finition/sacs/sac-isocol.webp' },
      { nom: 'Champion Colle C1 T', detail: { fr: 'Résistante au glissement, murs et sols.', en: 'Slip-resistant, for walls and floors.' }, produit: 'champion-colle', couleur: '#D5EBCF', image: '/media/finition/sacs/sac-champion.webp' },
      { nom: 'Starcol C1', detail: { fr: 'Grise ou blanche, carreaux jusqu’à 30 × 30 cm.', en: 'Grey or white, tiles up to 30 × 30 cm.' }, produit: 'starcol', couleur: '#FBEDB5', image: '/media/finition/sacs/sac-starcol.webp' },
    ],
  },
  {
    id: 'crepi',
    nom: { fr: 'Crépissage et montage', en: 'Render and masonry mortar' },
    bande: '#A4773C',
    texte: { fr: 'Crépi, mortier prêt à l’emploi pour crépir et monter les murs, en intérieur comme en extérieur.', en: 'Crépi, a ready-to-use mortar to render and build walls, indoors and out.' },
    photo: '/media/finition/compo/crepi.webp',
    produits: [
      {
        nom: 'Crépi 25 kg',
        detail: { fr: 'Mortier de crépissage et de montage.', en: 'Rendering and masonry mortar.' },
        produit: 'crepi',
        couleur: '#EBD2A8',
        image: '/marques/crepi.webp',
        points: [
          { fr: 'Pas de sable à apporter', en: 'No sand to bring' },
          { fr: 'Sable déjà traité et contrôlé', en: 'Sand already treated and checked' },
          { fr: 'Économie au rendement', en: 'Economical coverage' },
          { fr: 'Gain de temps sur le chantier', en: 'Saves time on site' },
        ],
      },
    ],
  },
]

/* ── Troisième passage (19/12/2026) : système de produits, tuiles, services ───────── */

export type UsageVitrine = {
  id: string
  nom: T
  texte: T
  href: string
  image: string
  video?: string
  icone: 'robinet' | 'forage' | 'station' | 'cuve' | 'cable' | 'rouleau' | 'plaque'
  couleur: string
}

/** Le système de produits : une colonne par usage, une vidéo ou une photo en fond */
export const USAGES: UsageVitrine[] = [
  { id: 'potable', nom: { fr: 'Eau potable', en: 'Drinking water' }, texte: { fr: 'Tubes PVC-U pression et PEHD, de PN6 à PN25.', en: 'PVC-U pressure and HDPE pipes, PN6 to PN25.' }, href: '/produits/pvc-u-pression', image: '/media/intro/pvc.jpg', video: '/media/intro/pvc.mp4', icone: 'robinet', couleur: '#008cc8' },
  { id: 'assainissement', nom: { fr: 'Assainissement', en: 'Sewerage' }, texte: { fr: 'Collecteurs enterrés pour les voiries et les eaux usées.', en: 'Buried sewers for roads and waste water.' }, href: '/produits/pvc-u-assainissement', image: '/media/pages/accueil/solutions/plasturgie/ex-eau-potable.webp', icone: 'station', couleur: '#0a5195' },
  { id: 'evacuation', nom: { fr: 'Évacuation', en: 'Drainage' }, texte: { fr: 'Eaux usées et eaux de pluie, de la maison au regard.', en: 'Waste and rain water, from the house to the manhole.' }, href: '/produits/pvc-u-evacuation', image: '/media/pages/accueil/solutions/plasturgie/ext-eaux-usees.webp', icone: 'forage', couleur: '#008cc8' },
  { id: 'stockage', nom: { fr: 'Stockage', en: 'Storage' }, texte: { fr: 'Cuves Roto et fosses septiques en polyéthylène.', en: 'Roto tanks and septic tanks in polyethylene.' }, href: '/produits/roto-cuve', image: '/media/catalogue/section/100/roto-cuve-fond.webp', icone: 'cuve', couleur: '#1e5bb8' },
  { id: 'reseaux', nom: { fr: 'Réseaux secs', en: 'Ducting' }, texte: { fr: 'Gaines et tubes pour l’électricité et les télécoms.', en: 'Conduits and pipes for power and telecoms.' }, href: '/produits?metier=plasturgie&famille=R%C3%A9seaux%20secs', image: '/media/pages/accueil/solutions/plasturgie/telecommunication.webp', icone: 'cable', couleur: '#0a5195' },
  { id: 'peinture', nom: { fr: 'Peintures', en: 'Paints' }, texte: { fr: 'Intérieur, façade, bois et métal, teintes à la machine.', en: 'Interior, façade, wood and metal, machine-tinted shades.' }, href: '/metiers/peinture', image: '/media/intro/peinture.jpg', video: '/media/intro/peinture.mp4', icone: 'rouleau', couleur: '#f15e22' },
  { id: 'finition', nom: { fr: 'Plâtres et colles', en: 'Plasters and adhesives' }, texte: { fr: 'Plaques Plakivoire, plâtres, colles à carreaux, crépi.', en: 'Plakivoire boards, plasters, tile adhesives, render.' }, href: '/metiers/finition', image: '/media/finition/compo/gamme-claire.webp', icone: 'plaque', couleur: '#a4773c' },
]

export type TuilePeinture = { id: string; nom: T; href: string; image: string; couleur: string }

/** Les tuiles « aplat + photo » de la peinture, par usage */
export const TUILES_PEINTURE: TuilePeinture[] = [
  { id: 'interieur', nom: { fr: 'Peintures intérieures', en: 'Interior paints' }, href: '/solutions/interieur', image: '/media/pages/accueil/solutions/plasturgie/inte-deco.webp', couleur: '#4d8890' },
  { id: 'facade', nom: { fr: 'Façades', en: 'Façades' }, href: '/solutions/exterieur', image: '/media/pages/accueil/solutions/peinture/revetement-facade.webp', couleur: '#d6b96a' },
  { id: 'bois', nom: { fr: 'Bois et vernis', en: 'Wood and varnish' }, href: '/produits?metier=peinture&famille=Bois', image: '/media/pages/accueil/solutions/peinture/boiserie-exterieur.webp', couleur: '#b86a45' },
  { id: 'fonds', nom: { fr: 'Préparer les murs', en: 'Wall preparation' }, href: '/produits?metier=peinture&famille=Pr%C3%A9paration%20des%20fonds', image: '/media/pages/accueil/solutions/peinture/traitement-de-surface.webp', couleur: '#5b7896' },
]

export type ServiceSippec = { id: string; geste: T; accroche: T; nom: T; texte: T; lien: T; href: string; image: string; plan?: boolean; preuve: { valeur: T; legende: T } }

/** Travailler avec SIPPEC : ce que le client obtient, appuyé sur des faits du site */
export const SERVICES_SIPPEC: ServiceSippec[] = [
  {
    id: 'commercial',
    geste: { fr: 'Vous appelez', en: 'You call' },
    accroche: { fr: 'Un commercial vous répond sous 24 heures ouvrées.', en: 'A sales contact answers within 24 working hours.' },
    image: '/media/covers/service-commerciale-cover.webp',
    preuve: { valeur: { fr: '24 h', en: '24 h' }, legende: { fr: 'ouvrées pour répondre à votre demande', en: 'working hours to answer your request' } },
    nom: { fr: 'Un interlocuteur commercial', en: 'A dedicated sales contact' },
    texte: { fr: 'Un commercial suit votre demande, du devis à la livraison. Réponse sous 24 heures ouvrées, en Côte d’Ivoire comme à l’export.', en: 'A sales contact follows your request from quote to delivery. Answer within 24 working hours, in Côte d’Ivoire and for export.' },
    lien: { fr: 'Demander un devis', en: 'Request a quote' },
    href: '/devis',
  },
  {
    id: 'technique',
    geste: { fr: 'Vous choisissez', en: 'You choose' },
    accroche: { fr: 'Le bon produit, fiche technique à l’appui.', en: 'The right product, data sheet in hand.' },
    image: '/media/covers/carriere-cover.webp',
    preuve: { valeur: { fr: '{fiches}', en: '{fiches}' }, legende: { fr: 'fiches techniques à télécharger', en: 'data sheets to download' } },
    nom: { fr: 'Le bon produit, documenté', en: 'The right product, documented' },
    texte: { fr: 'Fiches techniques, certificats et conseils de mise en œuvre, prêts pour vos dossiers d’appel d’offres et vos chantiers.', en: 'Data sheets, certificates and application advice, ready for your tender files and your sites.' },
    lien: { fr: 'Fiches et certificats', en: 'Data sheets and certificates' },
    href: '/documents',
  },
  {
    id: 'livraison',
    geste: { fr: 'Nous livrons', en: 'We deliver' },
    accroche: { fr: 'Livré au plus près de votre chantier.', en: 'Delivered as close as possible to your site.' },
    image: '/media/pages/commercial/sippec-presence-afrique-cote-divoire.webp',
    plan: true,
    preuve: { valeur: { fr: '1 000', en: '1,000' }, legende: { fr: 'distributeurs et 40 véhicules', en: 'dealers and 40 vehicles' } },
    nom: { fr: 'Livrer au plus près', en: 'Delivery close to you' },
    texte: { fr: 'Une plateforme logistique à Yopougon, 40 véhicules et un réseau de 1 000 distributeurs, en Côte d’Ivoire et dans la sous-région.', en: 'A logistics platform in Yopougon, 40 vehicles and a network of 1,000 dealers, in Côte d’Ivoire and the region.' },
    lien: { fr: 'Devenir distributeur', en: 'Become a dealer' },
    href: '/contact#distributeur',
  },
  {
    id: 'academie',
    geste: { fr: 'Nous formons', en: 'We train' },
    accroche: { fr: 'Vos artisans formés à la bonne pose.', en: 'Your tradespeople trained in proper application.' },
    image: '/media/covers/rejoindre-sippec-academie-cover.webp',
    preuve: { valeur: { fr: '4 000', en: '4,000' }, legende: { fr: 'artisans formés par l’Académie', en: 'tradespeople trained by the Academy' } },
    nom: { fr: 'Former les artisans', en: 'Training tradespeople' },
    texte: { fr: 'La SIPPEC Académie a formé 4 000 artisans aux bonnes pratiques de pose et d’application.', en: 'The SIPPEC Academy has trained 4,000 tradespeople in good installation and application practice.' },
    lien: { fr: 'Découvrir l’Académie', en: 'About the Academy' },
    href: '/academie',
  },
  {
    id: 'garanties',
    geste: { fr: 'Nous suivons', en: 'We follow up' },
    accroche: { fr: 'Chaque produit tracé, chaque réclamation suivie.', en: 'Every product traced, every claim followed up.' },
    image: '/media/covers/garantie-cover.webp',
    preuve: { valeur: { fr: 'N° de lot', en: 'Batch no.' }, legende: { fr: 'sur chaque produit, pour tout suivre', en: 'on every product, to trace everything' } },
    nom: { fr: 'Garanties et suivi', en: 'Guarantees and follow-up' },
    texte: { fr: 'Un numéro de lot sur chaque produit et une réclamation suivie jusqu’à sa résolution.', en: 'A batch number on every product, and every claim followed up until it is resolved.' },
    lien: { fr: 'Garanties et réclamations', en: 'Guarantees and claims' },
    href: '/garanties',
  },
]

/** Ordre du chantier pour le récit de la finition : on monte, on cloisonne, on lisse, on carrelle */
export const RECIT_FINITION: { categorie: string; verbe: T; titre: T; cote: T }[] = [
  { categorie: 'crepi', verbe: { fr: 'Monter', en: 'Build' }, titre: { fr: 'Monter et crépir les murs, sans sable à apporter.', en: 'Build and render walls, with no sand to bring.' }, cote: { fr: 'Sac de 25 kg', en: '25 kg bag' } },
  { categorie: 'plaques', verbe: { fr: 'Cloisonner', en: 'Partition' }, titre: { fr: 'Créer cloisons et plafonds, pièce sèche ou humide.', en: 'Create partitions and ceilings, dry or wet rooms.' }, cote: { fr: 'Plaques BA13', en: 'BA13 boards' } },
  { categorie: 'platres', verbe: { fr: 'Lisser', en: 'Smooth' }, titre: { fr: 'Combler, lisser, mouler les corniches.', en: 'Fill, smooth, cast the cornices.' }, cote: { fr: 'Plâtres de construction', en: 'Building plasters' } },
  { categorie: 'colles', verbe: { fr: 'Carreler', en: 'Tile' }, titre: { fr: 'Poser le carrelage pour longtemps.', en: 'Lay tiles that last.' }, cote: { fr: 'C1 · C1 T · C2', en: 'C1 · C1 T · C2' } },
]

export type Campagne = { id: string; image: string; href: string; alt: T; titre: T; texte: T; couleur: string; format: 'large' | 'moyen' }

/** Les campagnes de SIPPEC (bannières officielles du site sippec.ci), présentées en grandes cartes */
export const CAMPAGNES: Campagne[] = [
  {
    id: 'royal',
    image: '/media/slides/peintures/slide-royal.webp',
    href: '/produits/royal-vinylique-mat',
    alt: { fr: 'Campagne Royal, peinture vinylique et glycéro : « Élu produit de l’année ».', en: 'Royal campaign, vinyl and alkyd paint: “Voted product of the year”.' },
    titre: { fr: 'Royal', en: 'Royal' },
    texte: { fr: 'Peinture vinylique et glycéro', en: 'Vinyl and alkyd paint' },
    couleur: '#f15e22',
    format: 'large',
  },
  {
    id: 'champion',
    image: '/media/slides/peintures/slide-champion.webp',
    href: '/produits/champion-vinylique-exterieur',
    alt: { fr: 'Campagne Champion : « Le vrai blanc qui dure ».', en: 'Champion campaign: “The true white that lasts”.' },
    titre: { fr: 'Champion', en: 'Champion' },
    texte: { fr: 'Le vrai blanc qui dure', en: 'The true white that lasts' },
    couleur: '#2fa043',
    format: 'moyen',
  },
  {
    id: 'p77',
    image: '/media/slides/peintures/slide-p77.webp',
    href: '/produits/enduit-pate-77',
    alt: { fr: 'Campagne Enduit pâte P77 : « Peinture d’accord, mais enduit SIPPEC d’abord ! »', en: 'P77 filler campaign: “Paint, sure, but SIPPEC filler first!”' },
    titre: { fr: 'Enduit P77', en: 'P77 filler' },
    texte: { fr: 'Peinture d’accord, mais enduit SIPPEC d’abord', en: 'Paint, sure, but SIPPEC filler first' },
    couleur: '#7b3fb0',
    format: 'moyen',
  },
  {
    id: 'gouassou',
    image: '/media/slides/peintures/slide-gouassou.webp',
    href: '/academie',
    alt: { fr: 'Campagne SIPPEC Académie : « Gouassou qui finit jamais ! Ouvre, scanne et encaisse ».', en: 'SIPPEC Academy campaign: “Gouassou that never ends! Open, scan and cash in”.' },
    titre: { fr: 'Opération Gouassou', en: 'Gouassou operation' },
    texte: { fr: 'Ouvre, scanne et encaisse', en: 'Open, scan and cash in' },
    couleur: '#0a5195',
    format: 'moyen',
  },
  {
    id: 'colorant',
    image: '/media/slides/peintures/slide-colorant-universelle.webp',
    href: '/produits/colorant-universel',
    alt: { fr: 'Campagne Colorant universel Pro-Teinte : « Osez créer ! »', en: 'Pro-Teinte universal colourant campaign: “Dare to create!”' },
    titre: { fr: 'Colorant universel', en: 'Universal colourant' },
    texte: { fr: 'Osez créer, avec Pro-Teinte', en: 'Dare to create, with Pro-Teinte' },
    couleur: '#00a8e6',
    format: 'moyen',
  },
]

/** Teintes de la pièce illustrée : exemples d'ambiance, en attente du nuancier SIPPEC officiel */
export const TEINTES_PIECE: { nom: T; hex: string }[] = [
  { nom: { fr: 'Terracotta', en: 'Terracotta' }, hex: '#d9774b' },
  { nom: { fr: 'Bleu lagune', en: 'Lagoon blue' }, hex: '#5fa8c9' },
  { nom: { fr: 'Ocre soleil', en: 'Sun ochre' }, hex: '#e3a43a' },
  { nom: { fr: 'Vert tilleul', en: 'Lime green' }, hex: '#a9c48a' },
  { nom: { fr: 'Rose poudré', en: 'Powder pink' }, hex: '#e8b4b0' },
  { nom: { fr: 'Bleu nuit', en: 'Midnight blue' }, hex: '#24507f' },
  { nom: { fr: 'Sable', en: 'Sand' }, hex: '#e6d3b3' },
  { nom: { fr: 'Gris perle', en: 'Pearl grey' }, hex: '#b9c0c9' },
]

export type Marche = { id: string; nom: T; texte: T; href: string; image: string }

/** Quatre accès selon ce que vient faire le visiteur (audit du 25/12/2026) : chaque carte mène là où elle le dit */
export const MARCHES: Marche[] = [
  {
    id: 'acheter',
    nom: { fr: 'Acheter près de chez vous', en: 'Buy near you' },
    texte: { fr: 'Plus de 1 000 distributeurs vendent les produits SIPPEC : le service commercial vous indique le plus proche.', en: 'More than 1,000 dealers sell SIPPEC products: our sales team will point you to the nearest one.' },
    href: '/ou-acheter',
    image: '/media/finition/compo/carte-acheter.webp',
  },
  {
    id: 'chiffrer',
    nom: { fr: 'Faire chiffrer un chantier', en: 'Get a site quoted' },
    texte: { fr: 'Décrivez le chantier en quatre étapes : un commercial vous répond sous 24 heures ouvrées.', en: 'Describe the site in four steps: a sales rep answers within 24 working hours.' },
    href: '/devis',
    image: '/media/finition/compo/carte-chiffrer.webp',
  },
  {
    id: 'prescrire',
    nom: { fr: 'Prescrire un produit', en: 'Specify a product' },
    texte: { fr: 'Architectes et bureaux d’études : fiches techniques, normes et certificats à télécharger.', en: 'Architects and engineers: data sheets, standards and certificates to download.' },
    href: '/documents',
    image: '/media/pages/accueil/solutions/plasturgie/ex-eau-potable.webp',
  },
  {
    id: 'distribuer',
    nom: { fr: 'Devenir distributeur', en: 'Become a dealer' },
    texte: { fr: 'Quincaillerie, négoce ou entreprise : présentez votre activité, le service commercial vous rappelle.', en: 'Hardware store, merchant or contractor: tell us about your business and our sales team calls you back.' },
    href: '/contact#distributeur',
    image: '/media/covers/offre-cover.webp',
  },
]

/** Le mur des marques SIPPEC, chaque logo mène à son produit phare */
export const MARQUES_SIPPEC: { nom: string; logo: string; href: string }[] = [
  { nom: 'Royal', logo: '/marques/royal.webp', href: '/produits/royal-vinylique-mat' },
  { nom: 'Prince', logo: '/marques/prince.webp', href: '/produits/prince-vinylique' },
  { nom: 'Champion', logo: '/marques/champion.webp', href: '/produits/champion-vinylique-exterieur' },
  { nom: 'Star', logo: '/marques/star.webp', href: '/produits/star-enduit-ciment' },
  { nom: 'Plakivoire', logo: '/marques/plakivoire.webp', href: '/produits/plakivoire-standard' },
  { nom: 'Isocol', logo: '/marques/isocol.webp', href: '/produits/isocol' },
  { nom: 'Starcol', logo: '/marques/starcol.webp', href: '/produits/starcol' },
  { nom: 'Champion Colle', logo: '/marques/champion-colle.webp', href: '/produits/champion-colle' },
  { nom: 'Crépi', logo: '/marques/crepi.webp', href: '/produits/crepi' },
  { nom: 'Plâtre d’Ivoire', logo: '/marques/platre-ivoire.webp', href: '/produits/platre-d-ivoire' },
  { nom: 'Enduit P77', logo: '/marques/enduit-p77.webp', href: '/produits/enduit-pate-77' },
  { nom: 'Fixoprim', logo: '/marques/fixoprim.webp', href: '/produits/fixoprim' },
  { nom: 'Graffiato', logo: '/marques/graffiato.webp', href: '/produits/graffiato' },
  { nom: 'Granipro', logo: '/marques/granipro.webp', href: '/produits/granipro' },
  { nom: 'Marmorex', logo: '/marques/marmorex.webp', href: '/produits/marmorex' },
  { nom: 'Isoplast', logo: '/marques/isoplast.webp', href: '/produits/isoplast' },
  { nom: 'Ecogelec', logo: '/marques/ecogelec.webp', href: '/metiers/plasturgie' },
]

export type GesteRecit = { id: string; geste: T; titre: T; texte: T; produit: string; image: string; href: string }

/** Peintures : l'histoire d'un mur en quatre gestes, chaque geste porté par un produit (textes tirés des fiches) */
export const RECIT_PEINTURE: GesteRecit[] = [
  {
    id: 'lisser',
    geste: { fr: 'Lisser', en: 'Smooth' },
    titre: { fr: 'Tout commence par un mur lisse.', en: 'It all starts with a smooth wall.' },
    texte: {
      fr: 'L’enduit pâte P77, aux copolymères acryliques, lisse finement le support avant la peinture. Comptez 0,35 à 0,5 kg par m² et par passe.',
      en: 'P77 paste filler, made with acrylic copolymers, gives the surface a fine, smooth finish before painting. Allow 0.35 to 0.5 kg per m² per coat.',
    },
    produit: 'Enduit pâte P77',
    image: '/media/catalogue/peinture/6/enduit-p77.webp',
    href: '/produits/enduit-pate-77',
  },
  {
    id: 'peindre',
    geste: { fr: 'Peindre', en: 'Paint' },
    titre: { fr: 'Un mat profond, de la chambre au salon.', en: 'A deep matt, from bedroom to living room.' },
    texte: {
      fr: 'Royal Vinylique Mat, aux copolymères acryliques, donne aux murs un aspect mat profond, à l’intérieur comme à l’extérieur.',
      en: 'Royal Vinyl Matt, made with acrylic copolymers, gives walls a deep matt look, indoors and outdoors.',
    },
    produit: 'Royal Vinylique Mat',
    image: '/produits/royal-vinylique-mat-detoure.webp',
    href: '/produits/royal-vinylique-mat',
  },
  {
    id: 'habiller',
    geste: { fr: 'Habiller', en: 'Dress' },
    titre: { fr: 'Une façade bien couverte.', en: 'A well-covered façade.' },
    texte: {
      fr: 'Champion Vinylique Extérieur est une peinture mate, garnissante et opacifiante pour les façades : 4 à 6 m² par kilo et par couche.',
      en: 'Champion Exterior Vinyl is a matt, filling and opacifying paint for façades: 4 to 6 m² per kilo per coat.',
    },
    produit: 'Champion Vinylique Extérieur',
    image: '/produits/champion-vinylique-exterieur.webp',
    href: '/produits/champion-vinylique-exterieur',
  },
  {
    id: 'sublimer',
    geste: { fr: 'Sublimer', en: 'Enhance' },
    titre: { fr: 'Une laque tendue pour le bois et le métal.', en: 'A smooth gloss for wood and metal.' },
    texte: {
      fr: 'Royal Glycéro Brillant, aux résines alkydes, laque les portes, les volets et les grilles d’un aspect tendu et brillant.',
      en: 'Royal Glycero Gloss, made with alkyd resins, coats doors, shutters and gates with a smooth, glossy finish.',
    },
    produit: 'Royal Glycéro Brillant',
    image: '/produits/royal-glycero-brillant-detoure.webp',
    href: '/produits/royal-glycero-brillant',
  },
]
