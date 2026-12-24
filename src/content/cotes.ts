/*
  Cotes des fiches : trois données réelles par produit, telles que la fiche technique les donne.
  Elles légendent le spécimen (fiche cotée) et la ligne d'index. Source : fiches techniques SIPPEC (Drive, 15/12/2026)
  et catalogue.ts. Un produit absent d'ici est coté à partir de ses caractéristiques.
*/
import type { Locale } from '@/i18n/config'
import type { ProduitComplet } from './catalogue'

type Cote = { fr: [string, string]; en: [string, string] }
const c = (fr: [string, string], en: [string, string]): Cote => ({ fr, en })

export const COTES: Record<string, Cote[]> = {
  'royal-vinylique-mat': [
    c(['6 à 8 m²/kg', 'par couche'], ['6 to 8 m²/kg', 'per coat']),
    c(['30, 15 ou 5 kg', 'formats'], ['30, 15 or 5 kg', 'pack sizes']),
    c(['50 min', 'sec, à 25 °C'], ['50 min', 'dry, at 25 °C']),
  ],
  'royal-glycero-brillant': [
    c(['8 à 10 m²/kg', 'par couche'], ['8 to 10 m²/kg', 'per coat']),
    c(['20, 10, 4 ou 1 kg', 'formats'], ['20, 10, 4 or 1 kg', 'pack sizes']),
    c(['24 h', 'avant de recouvrir'], ['24 h', 'before recoating']),
  ],
  'champion-vinylique-interieur': [
    c(['4 à 6 m²/kg', 'par couche'], ['4 to 6 m²/kg', 'per coat']),
    c(['5, 15 ou 30 kg', 'formats'], ['5, 15 or 30 kg', 'pack sizes']),
    c(['30 à 40 min', 'sec, à 25 °C'], ['30 to 40 min', 'dry, at 25 °C']),
  ],
  'enduit-pate-77': [
    c(['0,35 à 0,5 kg/m²', 'par couche'], ['0.35 to 0.5 kg/m²', 'per coat']),
    c(['30 à 40 min', 'sec, à 20 °C'], ['30 to 40 min', 'dry, at 20 °C']),
    c(['4 h minimum', 'avant de recouvrir'], ['4 h minimum', 'before recoating']),
  ],
  fixoprim: [
    c(['6 à 8 m²/kg', 'par couche'], ['6 to 8 m²/kg', 'per coat']),
    c(['30 kg', 'seau plastique'], ['30 kg', 'plastic pail']),
    c(['1 h', 'sec, à 20 °C'], ['1 h', 'dry, at 20 °C']),
  ],
  graffiato: [
    c(['2,5 à 3,5 kg/m²', 'en une couche'], ['2.5 to 3.5 kg/m²', 'in one coat']),
    c(['Mat, grésé', 'ou ribbé'], ['Matt, sanded', 'or ribbed finish']),
    c(['Prêt à l’emploi', 'en pâte épaisse'], ['Ready to use', 'thick paste']),
  ],
  crepi: [
    c(['10 à 25 mm', 'par couche'], ['10 to 25 mm', 'per coat']),
    c(['A1', 'réaction au feu'], ['A1', 'reaction to fire']),
    c(['+5 à +30 °C', 'application'], ['+5 to +30 °C', 'application']),
  ],
  'plakivoire-standard': [
    c(['1 200 × 2 400', 'mm, bord aminci'], ['1,200 × 2,400', 'mm, tapered edge']),
    c(['12,5 mm', 'épaisseur'], ['12.5 mm', 'thickness']),
    c(['22 à 29 kg', 'par plaque'], ['22 to 29 kg', 'per board']),
  ],
  'plakivoire-hydro': [
    c(['Plaque H', 'parement vert'], ['Type H', 'green face']),
    c(['12,5 mm', 'épaisseur'], ['12.5 mm', 'thickness']),
    c(['1 200 × 2 400', 'mm'], ['1,200 × 2,400', 'mm']),
  ],
  'plakivoire-anti-feu': [
    c(['Plaque F', 'parement rose'], ['Type F', 'pink face']),
    c(['12,5 mm', 'épaisseur'], ['12.5 mm', 'thickness']),
    c(['1 200 × 2 400', 'mm'], ['1,200 × 2,400', 'mm']),
  ],
  'pvc-u-pression': [
    c(['PN6 à PN25', 'pressions nominales'], ['PN6 to PN25', 'nominal pressures']),
    c(['20 à 400 mm', 'diamètres'], ['20 to 400 mm', 'diameters']),
    c(['5,8 ou 6 m', 'longueur des barres'], ['5.8 or 6 m', 'pipe lengths']),
  ],
  pehd: [
    c(['PE100', 'MRS 10 MPa'], ['PE100', 'MRS 10 MPa']),
    c(['50 à 500 m', 'couronnes'], ['50 to 500 m', 'coils']),
    c(['5,8 à 12 m', 'barres'], ['5.8 to 12 m', 'straight lengths']),
  ],
  'tubes-ppr': [
    c(['4 m', 'longueur'], ['4 m', 'length']),
    c(['Thermofusion', 'bouts lisses'], ['Heat fusion', 'plain ends']),
    c(['PP-R', 'eau chaude et froide'], ['PP-R', 'hot and cold water']),
  ],
  'tube-crepine-forage': [
    c(['10 à 500 m', 'de profondeur'], ['10 to 500 m', 'deep']),
    c(['0,5 à 3 mm', 'fentes de crépine'], ['0.5 to 3 mm', 'screen slots']),
    c(['DIN 4925', 'norme'], ['DIN 4925', 'standard']),
  ],
  starcol: [
    c(['C1', 'classe'], ['C1', 'class']),
    c(['30 × 30 cm', 'carreaux, au plus'], ['30 × 30 cm', 'tiles, at most']),
    c(['3 à 4 min', 'de malaxage'], ['3 to 4 min', 'mixing']),
  ],
  isocol: [
    c(['C2', 'classe'], ['C2', 'class']),
    c(['Piscines', 'murs et sols'], ['Pools', 'walls and floors']),
    c(['EN 12004-1', 'norme'], ['EN 12004-1', 'standard']),
  ],
  'platre-d-ivoire': [
    c(['B1', 'extra fin, blanc'], ['B1', 'extra fine, white']),
    c(['70 %', 'taux de gâchage'], ['70 %', 'mixing ratio']),
    c(['EN 13279-1', 'norme'], ['EN 13279-1', 'standard']),
  ],
}

/** Trois cotes pour un produit : la sélection ci-dessus, sinon ses caractéristiques les plus courtes. */
export function cotesDe(p: ProduitComplet, lang: Locale, caracteristiques?: [string, string][]): [string, string][] {
  const choisies = COTES[p.slug]
  if (choisies) return choisies.map((x) => x[lang])
  const liste = (caracteristiques ?? p.caracteristiques ?? []).filter(([, v]) => v.length <= 34)
  return liste.slice(0, 3).map(([k, v]) => [v, k.toLowerCase()])
}
