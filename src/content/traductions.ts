/*
  Traduction anglaise du catalogue. Les fiches techniques PDF restent en français.
  Chaque produit peut redéfinir nom, famille, résumé, caractéristiques, usages, données d'application,
  étapes du système et tableau. Ce qui n'est pas traduit reste en français.
*/
import type { ProduitComplet, Tableau, Medias } from './catalogue'
import type { Locale } from '@/i18n/config'
import { EN } from './catalogue-en'

export type TraductionProduit = {
  nom?: string
  famille?: string
  resume?: string
  caracteristiques?: [string, string][]
  usages?: string[]
  infos?: Medias['infos']
  systeme?: string[]
  tableau?: Partial<Pick<Tableau, 'titre' | 'colonnes' | 'note'>>
}

export type ProduitLocalise = {
  nom: string
  famille: string
  resume: string
  caracteristiques?: [string, string][]
  usages?: string[]
  infos: Medias['infos']
  systeme: Medias['systeme']
  tableau?: Tableau
}

/** Libellés de caractéristiques fréquents, traduits mot pour mot quand le produit n'a pas sa propre traduction */
const LIBELLES: Record<string, string> = {
  Matière: 'Material',
  Matériau: 'Material',
  'Pressions nominales': 'Nominal pressures',
  Pression: 'Pressure',
  Diamètres: 'Diameters',
  Diamètre: 'Diameter',
  Longueurs: 'Lengths',
  Longueur: 'Length',
  Assemblage: 'Jointing',
  Alimentarité: 'Food contact',
  Couleur: 'Colour',
  Couleurs: 'Colours',
  Teintes: 'Colours',
  Aspect: 'Finish',
  Format: 'Size',
  Formats: 'Sizes',
  Épaisseur: 'Thickness',
  Épaisseurs: 'Thicknesses',
  Conditionnement: 'Packaging',
  Conditionnements: 'Packaging',
  Rendement: 'Coverage',
  Séchage: 'Drying time',
  Dilution: 'Thinning',
  Classe: 'Class',
  Type: 'Type',
  Usages: 'Uses',
  Usage: 'Use',
  Capacités: 'Capacities',
  Capacité: 'Capacity',
  Parement: 'Facing',
  Bords: 'Edges',
  Mélange: 'Mixing',
  Composition: 'Composition',
  'Réaction au feu': 'Reaction to fire',
  'Taux de gâchage': 'Mixing ratio',
  Carreaux: 'Tiles',
  Liant: 'Binder',
  Densité: 'Density',
  'Extrait sec': 'Solids content',
  Brillance: 'Gloss',
  Recouvrable: 'Recoatable',
  Application: 'Application',
  Supports: 'Substrates',
  Support: 'Substrate',
  Normes: 'Standards',
  Rigidité: 'Stiffness',
  'Classe de rigidité': 'Stiffness class',
  Série: 'Series',
  Fentes: 'Slots',
  'Largeur des fentes': 'Slot width',
  Raccordement: 'Connection',
  'Température d’application': 'Application temperature',
  'Température de service': 'Service temperature',
}

export function localiser(p: ProduitComplet, lang: Locale): ProduitLocalise {
  const base: ProduitLocalise = {
    nom: p.nom,
    famille: p.famille,
    resume: p.resume,
    caracteristiques: p.caracteristiques,
    usages: p.usages,
    infos: p.infos,
    systeme: p.systeme,
    tableau: p.tableau,
  }
  if (lang === 'fr') return base
  const t = EN[p.slug]
  const famille = t?.famille ?? FAMILLES[p.famille] ?? p.famille
  return {
    nom: t?.nom ?? p.nom,
    famille,
    resume: t?.resume ?? p.resume,
    caracteristiques: t?.caracteristiques ?? p.caracteristiques?.map(([k, v]) => [LIBELLES[k] ?? k, v]),
    usages: t?.usages ?? p.usages,
    infos: { ...p.infos, ...t?.infos },
    systeme: t?.systeme ? p.systeme.map((s, i) => ({ ...s, etape: t.systeme?.[i] ?? s.etape })) : p.systeme,
    tableau: p.tableau && { ...p.tableau, ...t?.tableau },
  }
}

/** Familles du catalogue */
export const FAMILLES: Record<string, string> = {
  "Adduction d'eau": 'Water supply',
  'Adduction d’eau': 'Water supply',
  Assainissement: 'Sewerage',
  'Évacuation et assainissement': 'Drainage and sewerage',
  Évacuation: 'Drainage',
  Forage: 'Boreholes',
  'Réseaux secs': 'Cable networks',
  Plomberie: 'Plumbing',
  'Plomberie sanitaire': 'Plumbing',
  'Laques glycéro': 'Alkyd enamels',
  'Métal et voirie': 'Metal and roads',
  Électricité: 'Electrical',
  'Aménagement intérieur': 'Interior fittings',
  'Aménagement extérieur': 'Outdoor fittings',
  'Stockage d’eau': 'Water storage',
  'Eaux pluviales': 'Rainwater',
  'Équipements de protection': 'Protective equipment',
  'Peintures murales': 'Wall paints',
  'Laques et glycéros': 'Enamels and alkyds',
  Laques: 'Enamels',
  'Revêtements de façade': 'Façade coatings',
  'Revêtements décoratifs': 'Decorative coatings',
  'Préparation des fonds': 'Surface preparation',
  Enduits: 'Fillers',
  Impressions: 'Primers',
  Vernis: 'Varnishes',
  Bois: 'Wood',
  'Bois et vernis': 'Wood and varnishes',
  Étanchéité: 'Waterproofing',
  Anticorrosion: 'Anti-corrosion',
  Voirie: 'Road marking',
  'Chimie et spécialités': 'Chemicals and specialities',
  Chimie: 'Chemicals',
  Diluants: 'Thinners',
  Colles: 'Adhesives',
  'Plaques de plâtre': 'Plasterboards',
  Plâtres: 'Plasters',
  'Colles à carrelage': 'Tile adhesives',
  Mortiers: 'Mortars',
}

/** Normes et certifications dont l'intitulé change en anglais */
const NORMES_EN: Record<string, string> = { 'Agrément ONEP': 'ONEP approval', 'Label des consommateurs africains': 'African Consumers Label' }
export const nomNorme = (nom: string, lang: Locale) => (lang === 'en' ? (NORMES_EN[nom] ?? nom) : nom)
