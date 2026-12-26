/*
  Univers Tubes et cuves (plasturgie), même mise en scène que la page Peintures (Sapec) :
  hero vidéo plein écran, « Quel réseau construisez-vous ? », vitrines par usage, focus produit
  (configurateur PVC-U, cuve en 360°), bande du marquage, catalogue. Les textes reprennent les fiches
  techniques (catalogue.ts) et l'ancien site sippec.ci ; aucun chiffre n'est ajouté.
*/
import type { T } from '@/i18n/config'
import type { Support, Vitrine } from './peintures'

export const HERO_TUBES = {
  /**
    Photo réelle du laboratoire SIPPEC : essai de traction sur un tube PVC (tour du site du 26/12 :
    le tuyau bleu aux gouttes, vidéo 3D, faisait illustration). La vidéo 3D n'est plus jouée ici.
  */
  image: '/media/pages/garanties/rd_plasturgie.webp',
  cadrage: '70% 40%',
  video: undefined as string | undefined,
  titre: { fr: 'Tubes et cuves pour l’eau et les réseaux', en: 'Pipes and tanks for water and networks' } as T,
  /** Accroche des brochures SIPPEC (diapositive plasturgie de l'accueil) */
  devise: { fr: 'L’eau, une richesse. Sa distribution, notre engagement.', en: 'Water is precious. Delivering it is our commitment.' } as T,
}

const TRANSPORTER: T = { fr: 'Transporter', en: 'Carry' }
const DISTRIBUER: T = { fr: 'Distribuer', en: 'Distribute' }
const STOCKER: T = { fr: 'Stocker', en: 'Store' }

/** « Quel réseau construisez-vous ? » : le réseau, étape par étape, avec les produits de la gamme */
export const RESEAUX: Support[] = [
  {
    id: 'eau-potable',
    nom: { fr: 'Eau potable', en: 'Drinking water' },
    question: { fr: 'Réseau, branchement, maison', en: 'Mains, connection, home' },
    image: '/media/repli/tube-accueil.webp',
    texte: {
      fr: 'Du réseau enterré au robinet : tubes sous pression de qualité alimentaire, puis le PPR dans le bâtiment, et une cuve pour la réserve.',
      en: 'From the buried mains to the tap: food-grade pressure pipes, then PPR inside the building, and a tank for storage.',
    },
    couches: [
      {
        role: TRANSPORTER,
        texte: { fr: 'Réseau et branchements sous pression', en: 'Pressure mains and connections' },
        produits: ['pvc-u-pression', 'pehd'],
      },
      {
        role: DISTRIBUER,
        texte: { fr: 'Eau chaude et froide dans le bâtiment', en: 'Hot and cold water in the building' },
        produits: ['tubes-ppr'],
      },
      {
        role: STOCKER,
        texte: { fr: 'Une réserve d’eau sur place', en: 'Water storage on site' },
        produits: ['roto-cuve'],
      },
    ],
  },
  {
    id: 'forage',
    nom: { fr: 'Forage d’eau', en: 'Water borehole' },
    question: { fr: 'Ville, village, exploitation', en: 'Town, village, farm' },
    image: '/media/tubes/scenes/forage-produit.webp',
    texte: {
      fr: 'Tuber le forage avec des tubes pleins et des crépines, remonter l’eau, la stocker, puis irriguer.',
      en: 'Case the borehole with plain pipes and screens, bring the water up, store it, then irrigate.',
    },
    couches: [
      {
        role: { fr: 'Tuber', en: 'Case' },
        texte: { fr: 'Tubes pleins et crépines filetés', en: 'Threaded plain pipes and screens' },
        produits: ['tube-crepine-forage'],
      },
      {
        role: STOCKER,
        texte: { fr: 'Réservoir vertical en polyéthylène', en: 'Vertical polyethylene tank' },
        produits: ['roto-cuve'],
      },
      {
        role: { fr: 'Irriguer', en: 'Irrigate' },
        texte: { fr: 'Arrosage et irrigation', en: 'Watering and irrigation' },
        produits: ['pehd', 'tube-arrosage'],
      },
    ],
  },
  {
    id: 'assainissement',
    nom: { fr: 'Évacuation et assainissement', en: 'Drainage and sewerage' },
    question: { fr: 'Eaux usées, eaux pluviales', en: 'Waste water, rainwater' },
    image: '/media/catalogue/section/87/assainissement-sippec.webp',
    texte: {
      fr: 'Évacuer les eaux du bâtiment, les conduire dans le réseau enterré, puis les traiter quand il n’y a pas de tout-à-l’égout.',
      en: 'Drain water out of the building, carry it into the buried network, then treat it where there is no sewer.',
    },
    couches: [
      {
        role: { fr: 'Évacuer', en: 'Drain' },
        texte: { fr: 'Descentes, chutes et eaux pluviales', en: 'Downpipes, stacks and rainwater' },
        produits: ['pvc-u-evacuation', 'gouttiere-pvc'],
      },
      {
        role: { fr: 'Collecter', en: 'Collect' },
        texte: { fr: 'Réseau d’eaux usées enterré', en: 'Buried waste-water network' },
        produits: ['pvc-u-assainissement'],
      },
      {
        role: { fr: 'Traiter', en: 'Treat' },
        texte: { fr: 'Fosse septique en polyéthylène', en: 'Polyethylene septic tank' },
        produits: ['roto-fs'],
      },
    ],
  },
  {
    id: 'reseaux-secs',
    nom: { fr: 'Câbles et télécoms', en: 'Cables and telecoms' },
    question: { fr: 'Électricité, fibre, téléphone', en: 'Power, fibre, telephone' },
    image: '/media/catalogue/section/94/reseaux-secs-sippec.webp',
    texte: {
      fr: 'Protéger les câbles enterrés ou encastrés, puis signaler les canalisations pour éviter les arrachages.',
      en: 'Protect buried or embedded cables, then mark the lines to prevent them being torn out.',
    },
    couches: [
      {
        role: { fr: 'Protéger', en: 'Protect' },
        texte: { fr: 'Fourreaux et conduits', en: 'Ducts and conduits' },
        produits: ['pvc-u-telecom', 'gaine-annelee', 'tube-orange'],
      },
      {
        role: { fr: 'Encastrer ou poser', en: 'Embed or surface-mount' },
        texte: { fr: 'Dans le bâtiment', en: 'Inside the building' },
        produits: ['tube-irl-iro', 'goulotte-pvc'],
      },
      {
        role: { fr: 'Signaler', en: 'Mark' },
        texte: { fr: 'Au-dessus de la canalisation', en: 'Above the line' },
        produits: ['grillage-avertisseur'],
      },
    ],
  },
]

/** Vitrines par usage ; le rayon renvoie à la famille du catalogue pour « voir tout le rayon » */
export const VITRINES_TUBES: (Vitrine & { famille: string })[] = [
  {
    rayon: 'eau-potable',
    famille: "Adduction d'eau",
    sur: { fr: 'Du réseau au robinet', en: 'From mains to tap' },
    titre: { fr: 'Tubes pour l’eau potable', en: 'Pipes for drinking water' },
    texte: {
      fr: 'PVC-U pression de PN6 à PN25, PEHD PE100 en barres ou en couronnes, PPR pour l’eau chaude et froide. PVC-U pression et PEHD : qualité alimentaire attestée par Eurofins.',
      en: 'PVC-U pressure pipes from PN6 to PN25, PE100 HDPE in lengths or coils, PPR for hot and cold water. PVC-U pressure and HDPE: food grade attested by Eurofins.',
    },
    produits: ['pvc-u-pression', 'pehd', 'tubes-ppr'],
  },
  {
    rayon: 'forage-stockage',
    famille: 'Forage',
    sur: { fr: 'Capter et garder l’eau', en: 'Draw and keep water' },
    titre: { fr: 'Forage et stockage', en: 'Boreholes and storage' },
    texte: {
      fr: 'Des tubes et crépines de forage de 10 à 500 m de profondeur, des cuves Roto pour la réserve, et l’arrosage des cultures.',
      en: 'Borehole pipes and screens from 10 to 500 m deep, Roto tanks for storage, and watering for crops.',
    },
    produits: ['tube-crepine-forage', 'roto-cuve', 'tube-arrosage'],
  },
  {
    rayon: 'assainissement',
    famille: 'Évacuation et assainissement',
    sur: { fr: 'Évacuer et traiter', en: 'Drain and treat' },
    titre: { fr: 'Évacuation et assainissement', en: 'Drainage and sewerage' },
    texte: {
      fr: 'Tubes d’évacuation et d’assainissement en PVC-U, gouttières pour les eaux pluviales, fosse septique Roto FS.',
      en: 'PVC-U drainage and sewer pipes, gutters for rainwater, Roto FS septic tank.',
    },
    produits: ['pvc-u-evacuation', 'pvc-u-assainissement', 'roto-fs', 'gouttiere-pvc'],
  },
  {
    rayon: 'reseaux-secs',
    famille: 'Réseaux secs',
    sur: { fr: 'Protéger les câbles', en: 'Protect the cables' },
    titre: { fr: 'Réseaux secs et électricité', en: 'Cable networks and electrics' },
    texte: {
      fr: 'Fourreaux télécom, gaines annelées, tubes IRL/IRO et grillage avertisseur, du chantier enterré au bâtiment.',
      en: 'Telecom ducts, corrugated conduits, IRL/IRO tubes and warning mesh, from buried works to the building.',
    },
    produits: ['pvc-u-telecom', 'gaine-annelee', 'tube-irl-iro', 'grillage-avertisseur'],
  },
]

/** La signature du site : le marquage réel d'un tube PVC-U (brief, identité) */
export const MARQUAGE = 'SIPPEC PVC-U 110 × 6,6 PN16 ISO 1452-2:2009 AGRÉMENT ONEP CÔTE D’IVOIRE'

/** Les preuves propres aux tubes : NI 8501 (peinture Royal) reste sur la page Peinture et la page Groupe */
export const CERTIFS: { nom: string; texte: T }[] = [
  { nom: 'ISO 9001:2015', texte: { fr: 'Management de la qualité', en: 'Quality management' } },
  { nom: 'ACS', texte: { fr: 'Conformité sanitaire des tubes PVC-U pression et PEHD (Eurofins)', en: 'Sanitary compliance of PVC-U pressure and HDPE pipes (Eurofins)' } },
  { nom: 'ONEP', texte: { fr: 'Agrément de l’Office national de l’eau potable', en: 'National drinking water office approval' } },
  { nom: 'ISO 1452-2:2009', texte: { fr: 'Norme des tubes PVC-U pression, imprimée sur chaque tube', en: 'PVC-U pressure pipe standard, printed on every pipe' } },
]
