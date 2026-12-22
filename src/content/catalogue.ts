/*
  Catalogue SIPPEC — couche de contenu de la proposition.
  Source : fiches techniques PDF transmises par SIPPEC (Drive, 15/12/2026).
  En production, ces types deviennent des collections Payload CMS
  (Univers, Famille, Produit, Document), éditées dans le back-office du site.
*/
import { fichesPdf } from './fiches-pdf'
import ancienSite from './ancien-site.json'
import { VISUELS_DRIVE } from './visuels-drive'
import { VISUELS_FINITION } from './finitions'
import packshotsListe from './packshots.json'
import type { T } from '@/i18n/config'

export type UniversId = 'plasturgie' | 'peinture' | 'finition'

export type ZoneId =
  | 'forage'
  | 'adduction'
  | 'reseaux-secs'
  | 'assainissement'
  | 'plomberie'
  | 'carrelage'
  | 'cloisons'
  | 'murs'
  | 'facade'
  | 'bois-metal'

export type Univers = {
  id: UniversId
  /** Nom commercial de l'univers, le même partout sur le site (refonte du 19/12/2026).
      En interne, SIPPEC parle de plasturgie, peinture et finition (questionnaire) : les identifiants le gardent. */
  nom: T
  /** Ce que couvre le métier */
  sousTitre: T
  resume: T
  marques: string[]
  nouveau?: boolean
}

export type Tableau = {
  titre: string
  colonnes: string[]
  lignes: string[][]
  note?: string
  /** Cases « ligne|colonne » dont la valeur doit être confirmée par SIPPEC : affichées « à confirmer », jamais proposées au configurateur */
  aConfirmer?: string[]
}

export type Produit = {
  slug: string
  nom: string
  univers: UniversId
  famille: string
  resume: string
  zones: ZoneId[]
  caracteristiques?: [string, string][]
  usages?: string[]
  normes?: string[]
  tableau?: Tableau
  /** Marquage imprimé sur le tube en sortie d'extrudeuse (exemple de référence) */
  marquage?: string
}

export const univers: Univers[] = [
  {
    id: 'plasturgie',
    nom: { fr: 'Tubes et cuves', en: 'Pipes and tanks' },
    sousTitre: { fr: 'Tubes et réseaux', en: 'Pipes and networks' },
    resume: {
      fr: 'Tubes PVC, PEHD et PPR pour l’eau potable, l’assainissement, le forage, la plomberie et les réseaux secs.',
      en: 'PVC, HDPE and PPR pipes for drinking water, sewerage, boreholes, plumbing and cable networks.',
    },
    marques: ['SIPPEC', 'Ecogelec'],
  },
  {
    id: 'peinture',
    nom: { fr: 'Peintures', en: 'Paints' },
    sousTitre: { fr: 'Peintures et chimie', en: 'Paints and chemicals' },
    resume: {
      fr: 'Peintures murales, laques, revêtements de façade, vernis et produits de préparation, formulés pour le climat ivoirien.',
      en: 'Wall paints, enamels, façade coatings, varnishes and primers, formulated for the Ivorian climate.',
    },
    marques: ['Royal', 'Champion', 'Prince', 'Star', 'Fixoprim', 'Graffiato', 'Granipro', 'Marmorex', 'Isoplast', 'P77'],
  },
  {
    id: 'finition',
    nom: { fr: 'Plâtres et colles', en: 'Plasters and adhesives' },
    sousTitre: { fr: 'Plâtres, plaques et colles', en: 'Plasters, boards and adhesives' },
    resume: {
      fr: 'Plâtres, plaques de plâtre BA13, colles à carrelage et mortiers de crépissage pour le second œuvre.',
      en: 'Plasters, BA13 plasterboards, tile adhesives and rendering mortars for interior and finishing works.',
    },
    marques: ["Plâtre d'Ivoire", 'Plakivoire', 'Starcol', 'Isocol', 'Champion Colle', 'Crépi'],
    nouveau: true,
  },
]

/** Postes de chantier : servent de filtre « usage » dans le catalogue */
export const zones: { id: ZoneId; nom: T }[] = [
  { id: 'forage', nom: { fr: 'Forage', en: 'Boreholes' } },
  { id: 'adduction', nom: { fr: 'Eau potable', en: 'Drinking water' } },
  { id: 'reseaux-secs', nom: { fr: 'Réseaux secs', en: 'Cable networks' } },
  { id: 'assainissement', nom: { fr: 'Assainissement', en: 'Sewerage' } },
  { id: 'plomberie', nom: { fr: 'Plomberie', en: 'Plumbing' } },
  { id: 'carrelage', nom: { fr: 'Carrelage et crépi', en: 'Tiling and rendering' } },
  { id: 'cloisons', nom: { fr: 'Cloisons et plafonds', en: 'Partitions and ceilings' } },
  { id: 'murs', nom: { fr: 'Murs intérieurs', en: 'Interior walls' } },
  { id: 'facade', nom: { fr: 'Façades', en: 'Façades' } },
  { id: 'bois-metal', nom: { fr: 'Bois, métal et voirie', en: 'Wood, metal and roads' } },
]

const P: Produit[] = [
  // ── Réseaux et plasturgie ──────────────────────────────────────────────
  {
    slug: 'pvc-u-pression',
    nom: 'Tube PVC-U Pression',
    univers: 'plasturgie',
    famille: "Adduction d'eau",
    resume:
      "Tube en PVC non plastifié pour les réseaux d'eau sous pression et l'eau destinée à la consommation humaine, de PN6 à PN25.",
    zones: ['adduction'],
    caracteristiques: [
      ['Matière', 'PVC-U (non plastifié)'],
      ['Pressions nominales', 'PN6 à PN25'],
      ['Diamètres', '20 à 400 mm'],
      ['Longueurs', '5,8 m ou 6 m, autres sur demande'],
      ['Assemblage', 'À coller ou à joint (Anger)'],
      // Fiche PVC-U : « Nos tubes PRESSION sont certifiés de qualité alimentaire par … EUROFINS », ACS sur demande
      ['Alimentarité', 'Qualité alimentaire certifiée par Eurofins, attestation de conformité sanitaire sur demande'],
    ],
    usages: [
      "Réseaux de distribution d'eau potable",
      'Branchements et installations sous pression',
      'Transport de liquides alimentaires',
    ],
    normes: ['ISO 1452-2:2009', 'Agrément ONEP'],
    marquage: 'SIPPEC  PVC-U  110 × 6,6  PN16  ISO 1452-2',
    tableau: {
      titre: 'Épaisseurs de paroi (mm) par diamètre et pression nominale',
      colonnes: ['Diamètre (mm)', 'PN6', 'PN8', 'PN10', 'PN12,5', 'PN16', 'PN20', 'PN25'],
      lignes: [
        ['20', '–', '–', '–', '–', '1,5', '1,9', '–'],
        ['25', '–', '–', '–', '1,5', '1,9', '2,3', '–'],
        ['32', '–', '1,5', '1,6', '1,9', '2,4', '2,9', '–'],
        ['40', '1,5', '1,6', '1,9', '2,4', '3,0', '3,7', '–'],
        ['50', '1,6', '2,0', '2,4', '3,0', '3,7', '4,6', '–'],
        ['63', '2,0', '2,5', '3,0', '3,8', '4,7', '5,8', '–'],
        ['75', '2,3', '2,9', '3,6', '4,5', '5,6', '6,8', '–'],
        ['90', '2,8', '3,5', '4,3', '5,4', '6,7', '8,2', '–'],
        ['110', '2,7', '3,4', '4,2', '5,3', '6,6', '8,1', '10,0'],
        ['125', '3,1', '3,9', '4,8', '6,0', '7,4', '9,2', '11,4'],
        ['140', '3,5', '4,3', '5,4', '6,7', '8,3', '10,3', '12,7'],
        ['160', '4,0', '4,9', '6,2', '7,7', '9,5', '11,8', '14,6'],
        ['180', '4,4', '5,5', '6,9', '8,6', '10,7', '13,3', '16,4'],
        ['200', '4,9', '6,2', '7,7', '9,6', '11,9', '14,7', '18,2'],
        ['225', '5,5', '6,9', '8,6', '10,8', '13,4', '16,6', '18,2'],
        ['250', '6,2', '7,7', '9,6', '11,9', '14,8', '18,4', '–'],
        ['280', '6,9', '8,6', '10,7', '13,4', '16,6', '20,6', '–'],
        ['315', '7,7', '9,6', '12,1', '15,0', '18,6', '23,2', '–'],
        ['355', '8,7', '10,9', '13,6', '16,9', '21,1', '26,1', '–'],
        ['400', '9,8', '12,3', '15,3', '19,1', '23,7', '29,4', '–'],
      ],
      note: 'Jusqu’à 125 mm : assemblage à coller. De 140 à 400 mm : à joint ou à coller.',
      // Ø225 PN25 : la fiche donne 18,2 mm, comme le Ø200 (la norme ISO 1452-2 indique 20,5 mm). Question posée à SIPPEC.
      aConfirmer: ['225|PN25'],
    },
  },
  {
    slug: 'pehd',
    nom: 'Tube PEHD PE100',
    univers: 'plasturgie',
    famille: "Adduction d'eau",
    resume:
      'Tube semi-rigide noir en polyéthylène PE100, dont la couleur des bandes indique l’usage : bleu pour l’eau potable, vert pour les télécoms.',
    zones: ['adduction', 'reseaux-secs'],
    caracteristiques: [
      ['Matière', 'Polyéthylène haute densité PE100 (MRS 10 MPa)'],
      ['Barres', '5,8 m, 6 m, 11,8 m, 12 m'],
      ['Couronnes', '50 m, 100 m, 300 m, 500 m'],
      ['Repérage', 'Bandes bleues : eau potable. Bandes vertes : télécom. Sans bande : irrigation'],
      ['Abrasion', 'Six fois plus faible que l’acier'],
      // Fiche PEHD (même mention que la fiche PVC-U) ; l'ancien site cite l'attestation Eurofins pour le PEHD
      ['Alimentarité', 'Qualité alimentaire certifiée par Eurofins, attestation de conformité sanitaire sur demande'],
    ],
    usages: [
      "Réseaux enterrés d'adduction d'eau potable",
      'Branchements des bâtiments',
      'Irrigation',
      'Passage de câbles et de fibre optique (cœur silicone)',
    ],
    normes: ['ISO 4427-2:2019'],
    marquage: 'SIPPEC  PEHD PE100  63 × 5,8  PN16  ISO 4427-2',
  },
  {
    slug: 'tube-crepine-forage',
    nom: 'Tube et crépine PVC-U forage',
    univers: 'plasturgie',
    famille: 'Forage',
    resume:
      'Tubes pleins et crépines bleus, filetés mâle-femelle dans la masse, pour le tubage provisoire ou définitif des forages d’eau.',
    zones: ['forage'],
    caracteristiques: [
      ['Matière', 'PVC-U, couleur bleue'],
      ['Assemblage', 'Filetage trapézoïdal mâle / femelle'],
      ['Fentes de crépine', '0,5 / 1 / 1,5 / 2 / 2,5 / 3 mm'],
      ['Profondeur', 'De 10 à 500 m'],
      ['Alimentarité', 'Qualité alimentaire'],
    ],
    usages: [
      'Forages d’eau des villes, des villages, des particuliers et des agriculteurs',
      'Rabattement de nappe',
      'Sondages et travaux d’environnement',
    ],
    normes: ['DIN 4925'],
    marquage: 'SIPPEC  PVC-U FORAGE  160 × 7,5  DIN 4925',
    tableau: {
      titre: 'Gamme des tubes (mm)',
      colonnes: ['Diamètre extérieur', 'Diamètre intérieur', 'Paroi normale', 'Paroi renforcée'],
      lignes: [
        ['110', '100 / 96', '5,0', '7,0'],
        ['125', '115 / 110', '5,0', '7,5'],
        ['140', '127 / 123', '6,7', '8,3'],
        ['160', '145 / 141', '7,5', '9,5'],
        ['200', '183 / 177', '8,5', '11,5'],
        ['225', '205 / 199', '10,0', '13,0'],
        ['250', '225 / 218', '12,5', '16,0'],
        ['315', '286 / 277', '14,5', '19,0'],
        ['400', '365 / 357', '17,5', '21,5'],
      ],
    },
  },
  {
    slug: 'pvc-u-assainissement',
    nom: 'Tube PVC-U Assainissement',
    univers: 'plasturgie',
    famille: 'Évacuation et assainissement',
    resume:
      'Tube gris clair de 6 m pour les réseaux d’eaux usées, assemblé par collage jusqu’à 160 mm et par joint Anger au-delà.',
    zones: ['assainissement'],
    caracteristiques: [
      ['Matière', 'PVC-U, gris clair'],
      ['Longueur', '6 m, autres longueurs sur demande'],
      ['Assemblage', 'À coller (≤ 160 mm) ou joint EPDM Anger (> 160 mm)'],
    ],
    usages: ['Réseaux d’assainissement enterrés', 'Raccordement aux ouvrages en béton'],
    marquage: 'SIPPEC  PVC-U ASSAINISSEMENT  200',
  },
  {
    slug: 'pvc-u-evacuation',
    nom: 'Tube PVC-U Évacuation',
    univers: 'plasturgie',
    famille: 'Évacuation et assainissement',
    resume:
      'Tube léger pour l’évacuation des eaux usées, eaux vannes et eaux pluviales, à l’intérieur comme à l’extérieur des bâtiments.',
    zones: ['assainissement', 'plomberie'],
    usages: ['Descentes et chutes d’eaux usées', 'Eaux pluviales', 'Réseaux sous dallage'],
    marquage: 'SIPPEC  PVC-U ÉVACUATION  110',
  },
  {
    slug: 'tubes-ppr',
    nom: 'Tube PPR',
    univers: 'plasturgie',
    famille: 'Plomberie sanitaire',
    resume:
      'Tube vert en polypropylène random, soudé par thermofusion, pour l’eau chaude et l’eau froide sanitaires et les circuits fermés sous pression.',
    zones: ['plomberie'],
    caracteristiques: [
      ['Matière', 'Polypropylène random (PP-R), vert'],
      ['Longueur', '4 m'],
      ['Assemblage', 'Thermofusion, bouts lisses'],
    ],
    usages: [
      'Eau potable chaude et froide',
      'Climatisation et air comprimé',
      'Piscines et installations industrielles',
    ],
    marquage: 'SIPPEC  PP-R  EAU CHAUDE / EAU FROIDE',
  },
  {
    slug: 'pvc-u-telecom',
    nom: 'Tube PVC-U Télécom',
    univers: 'plasturgie',
    famille: 'Réseaux secs',
    resume:
      'Tube gris clair prémanchonné pour protéger les réseaux de télécommunication enterrés, y compris en terrain difficile.',
    zones: ['reseaux-secs'],
    marquage: 'SIPPEC  PVC-U TÉLÉCOM',
  },
  {
    slug: 'gaine-annelee',
    nom: 'Gaine annelée ICTA',
    univers: 'plasturgie',
    famille: 'Réseaux secs',
    resume:
      'Conduit isolant, cintrable et annelé pour protéger les câbles électriques en montage encastré, en dalle ou enterré.',
    zones: ['reseaux-secs'],
    normes: ['EN 61386-22'],
  },
  {
    slug: 'grillage-avertisseur',
    nom: 'Grillage avertisseur',
    univers: 'plasturgie',
    famille: 'Réseaux secs',
    resume:
      'Grillage en polypropylène posé au-dessus des canalisations enterrées pour les signaler et éviter les arrachages.',
    zones: ['reseaux-secs'],
    normes: ['NF EN 12613'],
  },
  {
    slug: 'lambris',
    nom: 'Lambris PVC-U',
    univers: 'plasturgie',
    famille: 'Aménagement intérieur',
    resume:
      'Lames alvéolaires de 5,8 m pour habiller plafonds, débords de toit et pièces d’eau, en quatorze coloris.',
    zones: ['cloisons'],
    caracteristiques: [
      ['Longueur', '5,8 m'],
      ['Conditionnement', '10 lattes par paquet, soit 11,3 m²'],
      ['Température d’usage', 'De −20 °C à +60 °C'],
    ],
  },

  // ── Peinture et chimie ─────────────────────────────────────────────────
  {
    slug: 'royal-vinylique-mat',
    nom: 'Royal Vinylique Mat',
    univers: 'peinture',
    famille: 'Peintures murales',
    resume: 'Peinture d’aspect mat profond aux copolymères acryliques, intérieur et extérieur.',
    zones: ['murs', 'facade'],
    caracteristiques: [
      ['Aspect', 'Mat profond'],
      ['Rendement', '6 à 8 m²/kg par couche'],
      ['Teintes', 'Blanc en stock, nuancier SIPPEC en machine à teinter'],
      ['Destination', 'Intérieur et extérieur'],
    ],
    normes: ['NI 8501:2017'],
  },
  {
    slug: 'royal-vinylique-satine',
    nom: 'Royal Vinylique Satiné',
    univers: 'peinture',
    famille: 'Peintures murales',
    resume: 'Peinture satinée lessivable aux copolymères acryliques, très résistante aux intempéries.',
    zones: ['murs', 'facade'],
    caracteristiques: [
      ['Aspect', 'Satin semi-tendu'],
      ['Rendement', '8 à 10 m²/kg en deux couches'],
      ['Séchage', '60 min à 25 °C, recouvrable après 4 h'],
      ['Dilution', 'À l’eau, 20 % maximum'],
      ['Conditionnement', '25 kg et 5 kg'],
      ['Conservation', '2 ans en emballage d’origine'],
    ],
  },
  {
    slug: 'royal-vinylique-veloute',
    nom: 'Royal Vinylique Velouté',
    univers: 'peinture',
    famille: 'Peintures murales',
    resume: 'Peinture d’aspect velouté aux copolymères acryliques pour les murs intérieurs et extérieurs.',
    zones: ['murs'],
    caracteristiques: [['Rendement', '7 à 9 m²/kg par couche']],
  },
  {
    slug: 'royal-mat-int-ext',
    nom: 'Royal Mat intérieur et extérieur',
    univers: 'peinture',
    famille: 'Peintures murales',
    resume: 'Peinture mate Royal pour la décoration des murs intérieurs et des façades.',
    zones: ['facade'],
  },
  {
    slug: 'champion-vinylique-interieur',
    nom: 'Champion Vinylique Intérieur',
    univers: 'peinture',
    famille: 'Peintures murales',
    resume: 'Peinture mate aux copolymères acryliques pour les travaux courants en intérieur.',
    zones: ['murs'],
    caracteristiques: [['Rendement', '4 à 6 m²/kg par couche']],
  },
  {
    slug: 'champion-vinylique-exterieur',
    nom: 'Champion Vinylique Extérieur',
    univers: 'peinture',
    famille: 'Peintures murales',
    resume: 'Peinture mate garnissante et opacifiante pour les façades et travaux courants en extérieur.',
    zones: ['facade'],
    caracteristiques: [['Rendement', '4 à 6 m²/kg par couche']],
  },
  {
    slug: 'prince-vinylique',
    nom: 'Prince Vinylique',
    univers: 'peinture',
    famille: 'Peintures murales',
    resume: 'Peinture intérieure mate, facile à appliquer et à séchage rapide.',
    zones: ['murs'],
    caracteristiques: [['Rendement', '6 m²/kg par couche']],
  },
  {
    slug: 'royal-glycero-brillant',
    nom: 'Royal Glycéro Brillant',
    univers: 'peinture',
    famille: 'Laques glycéro',
    resume: 'Laque de finition d’aspect tendu aux résines alkydes, pour murs, bois et métaux.',
    zones: ['bois-metal'],
    caracteristiques: [
      ['Rendement', '8 à 10 m²/kg par couche'],
      ['Conditionnement', '20 kg'],
    ],
  },
  {
    slug: 'royal-glycero-mat',
    nom: 'Royal Glycéro Mat',
    univers: 'peinture',
    famille: 'Laques glycéro',
    resume: 'Peinture de finition mate, très opacifiante et garnissante, aux résines alkydes.',
    zones: ['bois-metal'],
    caracteristiques: [['Rendement', '8 à 10 m²/kg par couche']],
  },
  {
    slug: 'champion-glycero-brillant',
    nom: 'Champion Glycéro Brillant',
    univers: 'peinture',
    famille: 'Laques glycéro',
    resume: 'Laque économique d’aspect tendu pour les travaux courants.',
    zones: ['bois-metal'],
    caracteristiques: [['Rendement', '6 à 8 m²/kg par couche']],
  },
  {
    slug: 'prince-glycero-brillant',
    nom: 'Prince Glycéro Brillant',
    univers: 'peinture',
    famille: 'Laques glycéro',
    resume: 'Laque de finition brillante d’aspect tendu aux résines alkydes.',
    zones: ['bois-metal'],
    caracteristiques: [['Rendement', '8 à 10 m²/kg par couche']],
  },
  {
    slug: 'email-laque-brillant',
    nom: 'Émail laqué brillant',
    univers: 'peinture',
    famille: 'Laques glycéro',
    resume: 'Peinture de décoration brillante aux résines alkydes, très garnissante.',
    zones: ['bois-metal'],
    caracteristiques: [['Rendement', '5 à 7 m²/kg par couche']],
  },
  {
    slug: 'graffiato',
    nom: 'Graffiato',
    univers: 'peinture',
    famille: 'Revêtements de façade',
    resume:
      'Revêtement épais d’aspect grésé qui décore et protège les façades neuves ou à rénover, appliqué à la taloche.',
    zones: ['facade'],
    caracteristiques: [
      ['Aspect', 'Mat, grésé ou ribbé'],
      ['Rendement', '2,5 à 3,5 kg/m² en une couche'],
      ['Teintes', 'Nuancier Graffiato, autres sur commande'],
      ['Application', 'Taloche inox puis taloche plastique'],
    ],
  },
  {
    slug: 'granipro',
    nom: 'Granipro',
    univers: 'peinture',
    famille: 'Revêtements de façade',
    resume: 'Revêtement décoratif de façade de la gamme SIPPEC.',
    zones: ['facade'],
  },
  {
    slug: 'marmorex',
    nom: 'Marmorex',
    univers: 'peinture',
    famille: 'Revêtements de façade',
    resume: 'Revêtement plastique épais aux copolymères acryliques, d’aspect décoratif, pour façades.',
    zones: ['facade'],
  },
  {
    slug: 'aquaflex',
    nom: 'Aquaflex',
    univers: 'peinture',
    famille: 'Revêtements de façade',
    resume:
      'Revêtement garnissant semi-épais d’aspect velouté, qui masque le faïençage et laisse respirer le support.',
    zones: ['facade'],
    caracteristiques: [['Rendement', '1 à 1,5 m²/kg par couche']],
  },
  {
    slug: 'isoplast',
    nom: 'Isoplast',
    univers: 'peinture',
    famille: 'Revêtements de façade',
    resume: 'Revêtement garnissant d’imperméabilisation pour murs et toitures-terrasses.',
    zones: ['facade'],
    caracteristiques: [['Rendement', 'Murs : 8 m²/kg par couche']],
  },
  {
    slug: 'fixoprim',
    nom: 'Fixoprim',
    univers: 'peinture',
    famille: 'Préparation des fonds',
    resume: 'Impression pigmentée acrylique à appliquer avant toute peinture vinylique.',
    zones: ['murs', 'facade'],
  },
  {
    slug: 'enduit-pate-77',
    nom: 'Enduit pâte P77',
    univers: 'peinture',
    famille: 'Préparation des fonds',
    resume: 'Enduit de lissage fin aux copolymères acryliques pour une finition lisse.',
    zones: ['murs'],
    caracteristiques: [['Rendement', '0,35 à 0,5 kg/m² par passe']],
  },
  {
    slug: 'enduit-pate-76',
    nom: 'Enduit pâte P76',
    univers: 'peinture',
    famille: 'Préparation des fonds',
    resume: 'Enduit de lissage blanc extra fin aux copolymères acryliques.',
    zones: ['murs'],
    caracteristiques: [['Rendement', '0,35 à 0,5 kg/m² par passe']],
  },
  {
    slug: 'star-enduit-ciment',
    nom: 'Star enduit ciment',
    univers: 'peinture',
    famille: 'Préparation des fonds',
    resume: 'Peinture mate acrylique à additionner de ciment pour les fonds bruts.',
    zones: ['facade'],
    caracteristiques: [['Rendement', '0,3 à 0,5 kg/m² de mélange par couche']],
  },
  {
    slug: 'anti-rouille-primaire',
    nom: 'Antirouille primaire',
    univers: 'peinture',
    famille: 'Métal et voirie',
    resume: 'Primaire antirouille aux résines alkydes pour l’acier, recouvrable par toutes les laques.',
    zones: ['bois-metal'],
    caracteristiques: [['Rendement', '6 à 7 m²/kg par couche']],
  },
  {
    slug: 'peinture-routiere',
    nom: 'Peinture routière',
    univers: 'peinture',
    famille: 'Métal et voirie',
    resume: 'Revêtement acrylique homologué pour le marquage routier.',
    zones: ['bois-metal'],
    caracteristiques: [['Rendement', '2 à 3 m²/kg']],
  },
  { slug: 'vernis-marin-concentre', nom: 'Vernis marin concentré', univers: 'peinture', famille: 'Bois', resume: 'Vernis super brillant aux résines alkydes, très résistant aux intempéries.', zones: ['bois-metal'], caracteristiques: [['Rendement', '10 à 12 m²/L par couche']] },
  { slug: 'vernis-teinte', nom: 'Vernis teinté', univers: 'peinture', famille: 'Bois', resume: 'Lasure satinée pour bois aux résines alkydes.', zones: ['bois-metal'], caracteristiques: [['Rendement', '10 m²/L par couche']] },
  { slug: 'vernis-a-eau', nom: 'Vernis à l’eau', univers: 'peinture', famille: 'Bois', resume: 'Vernis acrylique brillant de protection et de décoration.', zones: ['bois-metal'], caracteristiques: [['Rendement', '10 à 12 m²/L par couche']] },
  { slug: 'vernis-cellulosique-brillant', nom: 'Vernis cellulosique brillant', univers: 'peinture', famille: 'Bois', resume: 'Vernis incolore brillant aux résines nitrocellulosiques.', zones: ['bois-metal'] },
  { slug: 'vernis-cellulosique-mat', nom: 'Vernis cellulosique mat', univers: 'peinture', famille: 'Bois', resume: 'Vernis incolore mat aux résines nitrocellulosiques.', zones: ['bois-metal'], caracteristiques: [['Rendement', '8 à 10 m²/L par couche']] },
  { slug: 'vernis-pae-clair', nom: 'Vernis PAE clair', univers: 'peinture', famille: 'Bois', resume: 'Vernis clair brillant aux résines nitrocellulosiques.', zones: ['bois-metal'] },
  { slug: 'vernis-pae-rouge', nom: 'Vernis PAE rouge', univers: 'peinture', famille: 'Bois', resume: 'Vernis rouge brillant aux résines nitrocellulosiques.', zones: ['bois-metal'] },
  { slug: 'colle-a-bois', nom: 'Colle à bois', univers: 'peinture', famille: 'Bois', resume: 'Colle vinylique monocomposant, transparente après séchage.', zones: ['bois-metal'] },
  { slug: 'colorant-universel', nom: 'Colorant universel', univers: 'peinture', famille: 'Chimie et spécialités', resume: 'Colorant concentré pour teinter les peintures, jusqu’à 5 % du volume.', zones: ['murs', 'facade'] },
  { slug: 'diluant-a', nom: 'Diluant A', univers: 'peinture', famille: 'Chimie et spécialités', resume: 'Mélange de solvants pour diluer tous les systèmes alkydes.', zones: ['bois-metal'] },
  { slug: 'diluant-c', nom: 'Diluant C', univers: 'peinture', famille: 'Chimie et spécialités', resume: 'Diluant à haut pouvoir de dilution, utilisable comme dégraissant.', zones: ['bois-metal'] },
  { slug: 'acide-chlorhydrique', nom: 'Acide chlorhydrique', univers: 'peinture', famille: 'Chimie et spécialités', resume: 'Acide pour le nettoyage et le décapage des supports minéraux.', zones: ['carrelage'] },
  { slug: 'peinture-a-tableau-glycero', nom: 'Peinture à tableau glycéro', univers: 'peinture', famille: 'Chimie et spécialités', resume: 'Peinture spéciale tableaux scolaires aux résines alkydes.', zones: ['murs'] },
  { slug: 'peinture-a-tableau-vinylique', nom: 'Peinture à tableau vinylique', univers: 'peinture', famille: 'Chimie et spécialités', resume: 'Peinture mate spéciale tableaux scolaires, en phase aqueuse.', zones: ['murs'] },
  { slug: 'colle-carton', nom: 'Colle carton', univers: 'peinture', famille: 'Chimie et spécialités', resume: 'Colle vinylique monocomposant pour carton et papier.', zones: [] },

  // ── Plâtre, plaques et colles ──────────────────────────────────────────
  {
    slug: 'plakivoire-standard',
    nom: 'Plakivoire Standard BA13',
    univers: 'finition',
    famille: 'Plaques de plâtre',
    resume: 'Plaque de plâtre à parement ivoire pour cloisons, doublages, gaines techniques et plafonds.',
    zones: ['cloisons'],
    caracteristiques: [
      ['Type', 'Plaque A, bord aminci (BA)'],
      ['Épaisseur', '12,5 mm'],
      ['Format', '1 200 × 2 400 mm'],
      ['Masse', '22 à 29 kg'],
      ['Parement', 'Ivoire'],
    ],
    normes: ['EN 520:2004+A1:2009'],
  },
  {
    slug: 'plakivoire-hydro',
    nom: 'Plakivoire Hydro BA13',
    univers: 'finition',
    famille: 'Plaques de plâtre',
    resume: 'Plaque de plâtre à parement vert, traitée contre l’humidité, pour salles d’eau et cuisines.',
    zones: ['cloisons'],
    caracteristiques: [
      ['Type', 'Plaque H, bord aminci (BA)'],
      ['Épaisseur', '12,5 mm'],
      ['Format', '1 200 × 2 400 mm'],
      ['Parement', 'Vert'],
    ],
    normes: ['EN 520:2004+A1:2009'],
  },
  {
    slug: 'plakivoire-anti-feu',
    nom: 'Plakivoire Anti-feu BA13',
    univers: 'finition',
    famille: 'Plaques de plâtre',
    resume: 'Plaque de plâtre à parement rose, renforcée pour les locaux exigeant une résistance au feu.',
    zones: ['cloisons'],
    caracteristiques: [
      ['Type', 'Plaque F, bord aminci (BA)'],
      ['Épaisseur', '12,5 mm'],
      ['Format', '1 200 × 2 400 mm'],
      ['Parement', 'Rose'],
    ],
    normes: ['EN 520:2004+A1:2009'],
  },
  {
    slug: 'platre-d-ivoire',
    nom: "Plâtre d'Ivoire",
    univers: 'finition',
    famille: 'Plâtres',
    resume: 'Plâtre de construction pour enduits intérieurs, rebouchage et jointoiement.',
    zones: ['cloisons'],
  },
  {
    slug: 'platre-force',
    nom: 'Plâtre Force',
    univers: 'finition',
    famille: 'Plâtres',
    resume: 'Plâtre naturel extra fin pour reboucher, sceller et réaliser des moulages.',
    zones: ['cloisons'],
    caracteristiques: [
      ['Type', 'B1, extra fin'],
      ['Couleur', 'Blanc'],
      ['Taux de gâchage', '70 %'],
    ],
    normes: ['EN 13279-1:2008'],
  },
  {
    slug: 'starcol',
    nom: 'Starcol C1',
    univers: 'finition',
    famille: 'Colles à carrelage',
    resume:
      'Colle ciment standard, grise ou blanche, pour carreaux jusqu’à 30 × 30 cm sur murs et sols, en intérieur et extérieur.',
    zones: ['carrelage'],
    caracteristiques: [
      ['Classe', 'C1'],
      ['Carreaux', 'Jusqu’à 30 × 30 cm'],
      ['Mélange', 'À l’eau uniquement, 3 à 4 min'],
      ['Teintes', 'Gris, blanc (marbres et pierres)'],
    ],
    normes: ['EN 12004-1:2017'],
  },
  {
    slug: 'isocol',
    nom: 'Isocol C2',
    univers: 'finition',
    famille: 'Colles à carrelage',
    resume: 'Colle ciment améliorée anti-affaissement pour carrelages, marbres et piscines.',
    zones: ['carrelage'],
    caracteristiques: [['Classe', 'C2'], ['Usages', 'Murs, sols et piscines']],
    normes: ['EN 12004-1:2017'],
  },
  {
    slug: 'champion-colle',
    nom: 'Champion Colle carrelage',
    univers: 'finition',
    famille: 'Colles à carrelage',
    resume: 'Colle ciment à durcissement normal, résistante au glissement, pour murs et sols.',
    zones: ['carrelage'],
    normes: ['EN 12004-1:2017'],
  },
  {
    slug: 'crepi',
    nom: 'Crépi',
    univers: 'finition',
    famille: 'Mortiers',
    resume:
      'Mortier de crépissage et de montage prêt à l’emploi pour briques, parpaings et béton, en intérieur et extérieur.',
    zones: ['carrelage', 'facade'],
    caracteristiques: [
      ['Composition', 'Ciment, chaux et charge minérale 0/2,5'],
      ['Épaisseur', '10 à 25 mm par couche'],
      ['Température d’application', '+5 °C à +30 °C'],
      ['Réaction au feu', 'A1'],
    ],
    normes: ['EN 998-1:2016'],
  },
]

/** Contenus repris de l'ancien site sippec.ci : photos, vidéos, données d'application, système de pose */
export type Medias = {
  images: string[]
  videos: string[]
  espaces: ('interieur' | 'exterieur')[]
  infos: Partial<Record<'aspect' | 'dilution' | 'rendement' | 'format' | 'support' | 'sechage' | 'preparation' | 'application', string>>
  systeme: { etape: string; image: string; lien: string }[]
}

type Ancien = {
  enrichis: Record<string, Medias & { description: string }>
  nouveaux: (Medias & { slug: string; nom: string; univers: UniversId; famille: string; resume: string; zones: ZoneId[] })[]
}
const ancien = ancienSite as unknown as Ancien

const PACKSHOTS = new Set<string>(packshotsListe)
const RGB_DETOURES = new Set(['/produits/royal-glycero-brillant.webp', '/produits/royal-vinylique-mat.webp', '/produits/prince-vinylique.webp'])
/** Produits dont le pot vient de la banque d'images SIPPEC (détouré dans public/media/peinture/pots, vignette dans media/mini) */
const POTS_BANQUE = new Set([
  'royal-glycero-brillant', 'champion-glycero-brillant', 'prince-glycero-brillant', 'star-vinylique-mat', 'royal-vinylique-veloute',
  'enduit-pate-77', 'fixoprim', 'graffiato', 'vernis-pae-rouge', 'granipro', 'marmorex', 'peinture-routiere',
])
/** Retire les vignettes et place les packshots détourés en tête */
const sansVignettes = (l: string[]) => {
  const u = [...new Set(l.filter((i) => !i.includes('/_thumb')))]
  return [...u.filter((i) => PACKSHOTS.has(i) || RGB_DETOURES.has(i)), ...u.filter((i) => !PACKSHOTS.has(i) && !RGB_DETOURES.has(i))]
}

/** Logos de marque découpés du mur de marques SIPPEC (Drive) */
const MARQUES: [RegExp, string][] = [
  [/^royal-/, 'royal'],
  [/^prince-/, 'prince'],
  [/^champion-colle$/, 'champion-colle'],
  [/^champion-/, 'champion'],
  [/^star-/, 'star'],
  [/^fixoprim$/, 'fixoprim'],
  [/^enduit-pate-7[67]$/, 'enduit-p77'],
  [/^crepi$/, 'crepi'],
  [/^marmorex$/, 'marmorex'],
  [/^granipro$/, 'granipro'],
  [/^platre-d-ivoire$/, 'platre-ivoire'],
  [/^starcol$/, 'starcol'],
  [/^isocol$/, 'isocol'],
  [/^plakivoire-/, 'plakivoire'],
  [/^isoplast$/, 'isoplast'],
  [/^graffiato$/, 'graffiato'],
]
const logoDe = (slug: string) => {
  const m = MARQUES.find(([r]) => r.test(slug))
  return m ? `/marques/${m[1]}.webp` : undefined
}

const VIDE: Medias = { images: [], videos: [], espaces: [], infos: {}, systeme: [] }

export type ProduitComplet = Produit & Medias & { fiche: { octets: number; disponible: boolean }; logo?: string; packshot?: string }

const tous: ProduitComplet[] = [
  ...P.map((p) => {
    const e = ancien.enrichis[p.slug]
    return {
      ...p,
      ...VIDE,
      ...(e && { images: sansVignettes(e.images), videos: e.videos, espaces: e.espaces, infos: e.infos, systeme: e.systeme }),
      images: sansVignettes([...(VISUELS_DRIVE[p.slug] ?? []), ...(e ? e.images : [])]),
      logo: logoDe(p.slug),
      fiche: fichesPdf[p.slug] ?? { octets: 0, disponible: false },
    }
  }),
  ...ancien.nouveaux.map((n) => ({
    slug: n.slug,
    nom: n.nom,
    univers: n.univers,
    famille: n.famille,
    resume: n.resume,
    zones: n.zones,
    images: sansVignettes(n.images),
    videos: n.videos,
    espaces: n.espaces,
    infos: n.infos,
    systeme: n.systeme,
    logo: logoDe(n.slug),
    fiche: { octets: 0, disponible: false },
  })),
].map((p) => {
  const ancien = p.images.find((i) => PACKSHOTS.has(i) || RGB_DETOURES.has(i))
  // Finition : le sac ou la plaque détourés deviennent la première vue (fiche, cartes, recherche)
  const visuel = VISUELS_FINITION[p.slug]
  if (visuel) return { ...p, packshot: visuel, images: [visuel, ...p.images.filter((i) => i !== visuel)] }
  if (!POTS_BANQUE.has(p.slug)) return { ...p, packshot: ancien }
  // Pot de la banque d'images SIPPEC : il remplace l'ancien packshot, plus pâle, partout (fiche, cartes, recherche)
  const pot = `/media/peinture/pots/${p.slug}.webp`
  return { ...p, packshot: pot, images: [pot, ...p.images.filter((i) => i !== ancien)] }
})

/* Rangement : par métier, puis famille par famille. Les produits repris de l'ancien site rejoignent leur famille
   au lieu de s'ajouter en fin de liste ; à l'intérieur d'une famille, l'ordre de saisie est gardé. */
const rangMetier = (id: UniversId) => univers.findIndex((u) => u.id === id)
const rangFamille = new Map<string, number>()
tous.forEach((p, i) => {
  const cle = `${p.univers}|${p.famille}`
  if (!rangFamille.has(cle)) rangFamille.set(cle, i)
})
export const produits: ProduitComplet[] = tous
  .map((p, i) => ({ p, i }))
  .sort(
    (a, b) =>
      rangMetier(a.p.univers) - rangMetier(b.p.univers) ||
      rangFamille.get(`${a.p.univers}|${a.p.famille}`)! - rangFamille.get(`${b.p.univers}|${b.p.famille}`)! ||
      a.i - b.i,
  )
  .map(({ p }) => p)

/** Image principale d'un produit (packshot), ou undefined */
export const visuel = (p: Pick<ProduitComplet, 'images'>) => p.images[0]

export function produitsDuneZone(id: ZoneId) {
  return produits.filter((p) => p.zones.includes(id))
}

export function produitsDunUnivers(id: UniversId) {
  return produits.filter((p) => p.univers === id)
}

export function famillesDunUnivers(id: UniversId) {
  const map = new Map<string, typeof produits>()
  for (const p of produitsDunUnivers(id)) {
    const liste = map.get(p.famille) ?? []
    liste.push(p)
    map.set(p.famille, liste)
  }
  return [...map.entries()]
}

export function poids(octets: number) {
  if (octets >= 1_000_000) return `${(octets / 1_000_000).toFixed(1).replace('.', ',')} Mo`
  return `${Math.round(octets / 1000)} ko`
}

export function urlFiche(slug: string) {
  return `/fiches/${slug}.pdf`
}

/** Vignette 360 px générée à partir d'une image du catalogue (public/media/mini) */
export const mini = (src?: string) =>
  src && /^\/(media|produits)\//.test(src) ? '/media/mini' + src.replace(/^\/media/, '') : src

/** Image à montrer pour un produit : packshot, sinon photo, sinon logo de marque */
export const imageProduit = (p: Pick<ProduitComplet, 'images' | 'packshot' | 'logo'>) => p.packshot ?? p.images[0] ?? p.logo
