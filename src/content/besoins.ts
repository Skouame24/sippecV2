import type { Destination } from './solutions'

/**
  Entrées par besoin de la page Solutions (26/12/2026) : chaque besoin donne les produits SIPPEC
  à utiliser ensemble, dans l'ordre du chantier. Le rôle de chaque produit reprend son usage
  tel que décrit sur sa fiche (catalogue) ; aucune performance n'est ajoutée ici.
*/
export type Besoin = {
  id: string
  destination: Destination
  nom: { fr: string; en: string }
  texte: { fr: string; en: string }
  produits: { slug: string; role: { fr: string; en: string } }[]
}

export const BESOINS: Besoin[] = [
  {
    id: 'salle-de-bain',
    destination: 'interieur',
    nom: { fr: 'Salle de bain', en: 'Bathroom' },
    texte: { fr: 'L’eau qui arrive, l’eau qui part, des murs qui tiennent à l’humidité.', en: 'Water in, water out, and walls that stand up to damp.' },
    produits: [
      { slug: 'tubes-ppr', role: { fr: 'Eau chaude et eau froide', en: 'Hot and cold water' } },
      { slug: 'pvc-u-evacuation', role: { fr: 'Évacuation des eaux usées', en: 'Waste water outlet' } },
      { slug: 'plakivoire-hydro', role: { fr: 'Cloison des pièces d’eau', en: 'Partitions for wet rooms' } },
      { slug: 'isocol', role: { fr: 'Pose du carrelage', en: 'Tile fixing' } },
    ],
  },
  {
    id: 'facade',
    destination: 'exterieur',
    nom: { fr: 'Façade', en: 'Façade' },
    texte: { fr: 'Du parpaing brut à la teinte finale, en trois couches.', en: 'From bare blockwork to the final colour, in three coats.' },
    produits: [
      { slug: 'crepi', role: { fr: 'Crépissage du mur', en: 'Rendering the wall' } },
      { slug: 'fixoprim', role: { fr: 'Impression avant peinture', en: 'Primer before painting' } },
      { slug: 'royal-mat-int-ext', role: { fr: 'Peinture de la façade', en: 'Façade paint' } },
    ],
  },
  {
    id: 'forage',
    destination: 'exterieur',
    nom: { fr: 'Forage', en: 'Borehole' },
    texte: { fr: 'Tuber le forage, amener l’eau, la stocker.', en: 'Case the borehole, carry the water, store it.' },
    produits: [
      { slug: 'tube-crepine-forage', role: { fr: 'Tubage du forage', en: 'Borehole casing' } },
      { slug: 'pvc-u-pression', role: { fr: 'Réseau d’eau sous pression', en: 'Pressure water network' } },
      { slug: 'roto-cuve', role: { fr: 'Stockage de l’eau', en: 'Water storage' } },
    ],
  },
  {
    id: 'cloison',
    destination: 'interieur',
    nom: { fr: 'Cloison', en: 'Partition wall' },
    texte: { fr: 'La plaque, les joints, puis la peinture.', en: 'The board, the joints, then the paint.' },
    produits: [
      { slug: 'plakivoire-standard', role: { fr: 'Plaques de la cloison', en: 'Partition boards' } },
      { slug: 'platre-d-ivoire', role: { fr: 'Jointoiement et enduit', en: 'Jointing and skimming' } },
      { slug: 'fixoprim', role: { fr: 'Impression avant peinture', en: 'Primer before painting' } },
      { slug: 'royal-vinylique-mat', role: { fr: 'Peinture des murs', en: 'Wall paint' } },
    ],
  },
]
