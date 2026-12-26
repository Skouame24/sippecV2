/*
  Actualités reprises de sippec.ci (rubrique « Actualités »).
  Trois articles renvoient une erreur 503 sur l'ancien site : titres seulement, textes à fournir (voir A-CONFIRMER.md).
  La date du SIA 2024 (12 novembre) est celle de la liste des actualités de sippec.ci, relevée en relecture le 17/12. En production : contenu géré dans Payload CMS, relayé sur la chaîne WhatsApp SIPPEC.
*/
import type { T } from '@/i18n/config'

/**
  Les articles n'ont pas encore leur texte intégral (tour du site du 26/12/2026) : la rubrique est
  dépubliée (pages en 404, liens retirés du menu, du pied de page, de la recherche et du plan du site).
  Passer à true dès que SIPPEC a livré les textes.
*/
export const ACTUALITES_PUBLIEES = false

export type Actualite = {
  slug: string
  titre: T
  chapo: T
  date?: string
  image: string
  theme: T
}

const liste: Actualite[] = [
  {
    slug: 'assises-aaea-2024',
    titre: {
      fr: 'SIPPEC aux 93es Assises du Conseil stratégique et technologique de l’AAEA',
      en: 'SIPPEC at the 93rd AAEA Strategic and Technology Council',
    },
    chapo: {
      fr: 'Du 29 juillet au 1er août 2024, SIPPEC a présenté ses solutions pour la gestion de l’eau et l’assainissement aux acteurs africains du secteur.',
      en: 'From 29 July to 1 August 2024, SIPPEC presented its water and sanitation solutions to the African water sector.',
    },
    date: '2024-07-29',
    // Visuel officiel des Assises (invitation AAEA avec le logo SIPPEC), élargi en 16:9 sur fond flouté
    image: '/media/blog/aaea-2024.webp',
    theme: { fr: 'Événement', en: 'Event' },
  },
  {
    slug: 'evacuation-eaux-domestiques-afrique',
    titre: {
      fr: 'Évacuation des eaux domestiques en Afrique : les défis et les solutions SIPPEC',
      en: 'Domestic wastewater in Africa: the challenges and SIPPEC’s answers',
    },
    chapo: {
      fr: 'Tubes d’évacuation, d’assainissement et fosses Roto FS : comment la plasturgie améliore l’hygiène et protège l’environnement.',
      en: 'Drainage and sewer pipes and Roto FS septic tanks: how plastics improve hygiene and protect the environment.',
    },
    image: '/media/blog/175/les-defis-de-levacuation-des-eaux-domestiques-en-afrique-et-les-solutions-innovantes-de-sippec.webp',
    theme: { fr: 'Conseil', en: 'Advice' },
  },
  {
    slug: 'sia-2024',
    titre: {
      fr: 'SIPPEC au SIA 2024 : nos solutions peinture et plasturgie pour le BTP',
      en: 'SIPPEC at SIA 2024: paint and pipe solutions for construction',
    },
    chapo: {
      fr: 'Les gammes peinture et plasturgie présentées aux professionnels du bâtiment.',
      en: 'The paint and pipe ranges, presented to building professionals.',
    },
    date: '2024-11-12',
    image: '/media/videos/sippec-bu-peinture.jpg',
    theme: { fr: 'Événement', en: 'Event' },
  },
  {
    slug: 'tubes-pehd-adduction',
    titre: {
      fr: 'Les avantages des tubes PEHD pour les projets d’adduction d’eau',
      en: 'Why HDPE pipes suit water supply projects',
    },
    chapo: {
      fr: 'Souplesse, soudure bout à bout, résistance aux chocs : ce que le PEHD apporte aux réseaux d’eau potable.',
      en: 'Flexibility, butt welding, impact resistance: what HDPE brings to drinking-water networks.',
    },
    image: '/media/videos/sippec-bu-pvc.jpg',
    theme: { fr: 'Conseil', en: 'Advice' },
  },
  {
    slug: 'qualite-et-innovation',
    titre: {
      fr: 'Qualité et innovation, la clé de réussite de SIPPEC',
      en: 'Quality and innovation, the key to SIPPEC’s success',
    },
    chapo: {
      fr: 'Les certifications ISO 9001, 14001 et 45001 et les engagements qui guident la production à Yopougon.',
      en: 'The ISO 9001, 14001 and 45001 certifications and the commitments behind production in Yopougon.',
    },
    image: '/media/usine-aerienne.jpg',
    theme: { fr: 'Entreprise', en: 'Company' },
  },
]

/** La plus récente d'abord : elle passe « à la une » de la page Actualités et en tête de l'accueil.
    Les articles sans date suivent, dans l'ordre de la liste. */
export const actualites: Actualite[] = [...liste].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
