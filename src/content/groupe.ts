/*
  Page « Le groupe », refonte du 20/12/2026 : fond blanc, épuré, et ce qui différencie SIPPEC.
  Tous les chiffres viennent de entreprise.ts (sources : ancien site, questionnaire, fiches) ;
  aucun n'est ajouté ici. Les points douteux restent dans A-CONFIRMER.md.
*/
import type { T } from '@/i18n/config'

/** Boucle aérienne du complexe, tirée du film « BU Peinture » (19,1 à 22,7 s, ralentie, aller-retour, sans son) */
export const USINE = { video: '/media/groupe/usine.mp4', image: '/media/groupe/usine.webp' }

export type Preuve = { valeur: string; legende: T }
export type Visuel =
  | { type: 'photo'; src: string; alt: T }
  | { type: 'detoure'; src: string; alt: T }
  | { type: 'trio'; alt: T }
  | { type: 'carte'; src: string; alt: T }

export type Difference = { id: string; court: T; titre: T; texte: T; preuves: Preuve[]; visuel: Visuel; lien: { libelle: T; href: string } }

export const DIFFERENCES: Difference[] = [
  {
    id: 'un-fabricant',
    court: { fr: 'Un seul fabricant', en: 'One manufacturer' },
    titre: { fr: 'Un seul fabricant pour trois métiers du bâtiment.', en: 'One manufacturer for three building trades.' },
    texte: {
      fr: 'Tubes et cuves, peintures, plâtres et colles : un chantier trouve chez SIPPEC ses réseaux, ses murs et ses finitions. Un seul interlocuteur, un seul devis, et des produits pensés pour aller ensemble.',
      en: 'Pipes and tanks, paints, plasters and adhesives: a building site finds its networks, walls and finishes at SIPPEC. One contact, one quote, and products designed to work together.',
    },
    preuves: [
      { valeur: '3', legende: { fr: 'métiers, un seul complexe', en: 'trades, one complex' } },
      { valeur: '500', legende: { fr: 'références (formats, teintes, diamètres)', en: 'product references (sizes, colours, diameters)' } },
    ],
    visuel: { type: 'trio', alt: { fr: 'Un tube PVC-U marqué, un pot Royal, une plaque Plakivoire et un sac de Plâtre d’Ivoire.', en: 'A marked PVC-U pipe, a Royal paint can, a Plakivoire board and a bag of Plâtre d’Ivoire.' } },
    lien: { libelle: { fr: 'Nos trois métiers', en: 'Our three trades' }, href: '#metiers' },
  },
  {
    id: 'yopougon',
    court: { fr: 'Fabriqué à Yopougon', en: 'Made in Yopougon' },
    titre: { fr: 'Tout sort du complexe de Yopougon.', en: 'Everything comes out of the Yopougon complex.' },
    texte: {
      fr: 'Production, contrôle, stockage et départ des livraisons : les tubes, cuves, peintures et plâtres SIPPEC sont fabriqués sur sa plateforme industrielle d’Abidjan, modernisée en 2016 et inaugurée en complexe en 2019.',
      en: 'Production, testing, storage and dispatch: SIPPEC pipes, tanks, paints and plasters are made on its industrial platform in Abidjan, modernised in 2016 and inaugurated as a complex in 2019.',
    },
    preuves: [
      { valeur: '50 000 m²', legende: { fr: 'de plateforme industrielle', en: 'industrial platform' } },
      { valeur: '600', legende: { fr: 'salariés sur le complexe', en: 'employees on site' } },
    ],
    visuel: {
      type: 'photo',
      src: '/media/videos/carriere_timelipse.jpg',
      alt: { fr: 'Une halle de production du complexe de Yopougon.', en: 'A production hall at the Yopougon complex.' },
    },
    lien: { libelle: { fr: 'Voir le film du groupe', en: 'Watch the group film' }, href: '#film' },
  },
  {
    id: 'controle',
    court: { fr: 'Contrôlé et certifié', en: 'Tested and certified' },
    titre: { fr: 'Contrôlé en laboratoire, certifié par des tiers.', en: 'Lab-tested, certified by third parties.' },
    texte: {
      fr: 'Les tubes et les peintures passent par leurs laboratoires de contrôle avant de quitter l’usine. La qualité est attestée par des organismes indépendants : Bureau Veritas, Eurofins, l’ONEP et CODINORM.',
      en: 'Pipes and paints go through their own testing labs before leaving the plant. Quality is attested by independent bodies: Bureau Veritas, Eurofins, ONEP and CODINORM.',
    },
    preuves: [
      { valeur: '4', legende: { fr: 'certifications et agréments', en: 'certifications and approvals' } },
      { valeur: 'ISO 9001', legende: { fr: 'version 2015, management de la qualité', en: '2015 edition, quality management' } },
    ],
    visuel: {
      type: 'photo',
      src: '/media/pages/garanties/rd_plasturgie.webp',
      alt: { fr: 'Un essai mécanique au laboratoire de la plasturgie.', en: 'A mechanical test in the pipe quality lab.' },
    },
    lien: { libelle: { fr: 'Voir les certificats', en: 'See the certificates' }, href: '/documents#certificats' },
  },
  {
    id: 'tracable',
    court: { fr: 'Traçable', en: 'Traceable' },
    titre: { fr: 'Traçable, du tube au chantier.', en: 'Traceable, from pipe to site.' },
    texte: {
      fr: 'Chaque tube porte son marquage : matière, diamètre, épaisseur, pression, norme et agrément. Chaque réclamation reçoit un numéro de suivi et une réponse sous 72 heures ouvrées.',
      en: 'Every pipe carries its marking: material, diameter, wall thickness, pressure, standard and approval. Every complaint gets a tracking number and an answer within 72 working hours.',
    },
    preuves: [
      { valeur: '72 h', legende: { fr: 'ouvrées pour répondre à une réclamation', en: 'working hours to answer a complaint' } },
      { valeur: '24 h', legende: { fr: 'ouvrées pour répondre à une demande de devis', en: 'working hours to answer a quote request' } },
    ],
    visuel: {
      type: 'detoure',
      src: '/media/repli/tube-fiche.webp',
      alt: { fr: 'Tube PVC-U SIPPEC avec son marquage : 110 × 6,6 PN16 ISO 1452-2.', en: 'SIPPEC PVC-U pipe with its marking: 110 × 6.6 PN16 ISO 1452-2.' },
    },
    lien: { libelle: { fr: 'Nos garanties', en: 'Our guarantees' }, href: '/garanties' },
  },
  {
    id: 'livre',
    court: { fr: 'Livré dans 9 pays', en: 'Delivered to 9 countries' },
    titre: { fr: 'Livré en Côte d’Ivoire et dans huit pays voisins.', en: 'Delivered in Côte d’Ivoire and eight neighbouring countries.' },
    texte: {
      fr: 'Une flotte de livraison, un réseau de distributeurs, et l’export vers le Burkina Faso, le Mali, le Bénin, le Niger, le Togo, la Guinée-Bissau, le Congo et la RD Congo.',
      en: 'A delivery fleet, a network of distributors, and exports to Burkina Faso, Mali, Benin, Niger, Togo, Guinea-Bissau, the Republic of the Congo and DR Congo.',
    },
    preuves: [
      { valeur: '40', legende: { fr: 'véhicules de livraison', en: 'delivery vehicles' } },
      { valeur: '1 000+', legende: { fr: 'distributeurs', en: 'distributors' } },
    ],
    visuel: {
      type: 'carte',
      src: '/media/pages/commercial/sippec-presence-afrique-cote-divoire.webp',
      alt: { fr: 'Carte de l’Afrique : la Côte d’Ivoire et les huit pays servis par SIPPEC.', en: 'Map of Africa: Côte d’Ivoire and the eight countries SIPPEC serves.' },
    },
    lien: { libelle: { fr: 'Trouver un distributeur', en: 'Find a distributor' }, href: '/trouver' },
  },
  {
    id: 'academie',
    court: { fr: 'Formé avec les artisans', en: 'Trained with craftsmen' },
    titre: { fr: 'Formé avec les artisans qui posent nos produits.', en: 'Trained with the craftsmen who apply our products.' },
    texte: {
      fr: 'Depuis 2018, la SIPPEC Académie forme les artisans du bâtiment aux bons gestes et aux bons produits, en Côte d’Ivoire comme dans la sous-région.',
      en: 'Since 2018, the SIPPEC Academy has trained building craftsmen in the right techniques and the right products, in Côte d’Ivoire and across the region.',
    },
    preuves: [
      { valeur: '4 000', legende: { fr: 'artisans formés', en: 'craftsmen trained' } },
      { valeur: '2018', legende: { fr: 'création de l’Académie', en: 'Academy founded' } },
    ],
    visuel: {
      type: 'photo',
      src: '/media/pages/sippec-academie/moments/1.webp',
      alt: { fr: 'Une promotion de la SIPPEC Académie devant le centre de formation.', en: 'A SIPPEC Academy class in front of the training centre.' },
    },
    lien: { libelle: { fr: 'La SIPPEC Académie', en: 'The SIPPEC Academy' }, href: '/academie' },
  },
]

/** Photo de chaque date des Repères (visuels déjà publiés sur le site) */
export const IMAGES_JALONS: Record<string, string> = {
  // Image de la vidéo réelle « BU PVC » : un opérateur sur la ligne d'extrusion
  '2011': '/media/groupe/production-tubes.webp',
  '2016': '/media/videos/carriere_timelipse.jpg',
  '2018': '/media/pages/sippec-academie/moments/1.webp',
  '2019': '/media/groupe/usine.webp',
  '2026': '/media/finition/compo/gamme-claire.webp',
}

/** Visuel d'en-tête de chaque métier (les mêmes que les pages métiers) */
export const VISUEL_METIER: Record<string, string> = {
  plasturgie: '/media/pages/garanties/rd_plasturgie.webp',
  peinture: '/media/repli/univers-peinture.webp',
  finition: '/media/finition/compo/gamme-claire.webp',
}
