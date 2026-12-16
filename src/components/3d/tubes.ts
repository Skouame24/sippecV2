/*
  Tubes du hero : diamètres et épaisseurs réels (fiches techniques SIPPEC),
  couleurs des matières telles que décrites dans les fiches.
  Unités de scène : 1 = 100 mm.
*/

export type TubeDef = {
  id: string
  /** diamètre extérieur (mm) */
  d: number
  /** épaisseur de paroi (mm) */
  e: number
  couleur: string
  interieur: string
  /** bandes de repérage le long du tube (PEHD) */
  bandes?: string
  /** position finale (unités de scène) */
  y: number
  z: number
  /** décalage de l'extrémité visible vers la gauche */
  x: number
  delai: number
  marquage?: boolean
}

export const TUBES: TubeDef[] = [
  // Forage PVC-U Ø160, paroi normale 7,5 mm, bleu (fiche Tube & crépine forage)
  { id: 'forage', d: 160, e: 7.5, couleur: '#1f6fd1', interieur: '#16529c', y: 1.45, z: -2.2, x: 0.9, delai: 0.35 },
  // PVC-U pression Ø110 PN16, paroi 6,6 mm, gris (fiche PVC-U Pression)
  { id: 'pvc', d: 110, e: 6.6, couleur: '#8d959b', interieur: '#c9ced1', y: 0, z: 0, x: -1.6, delai: 0, marquage: true },
  // PEHD PE100 Ø63, noir à bandes bleues (fiche PEHD)
  { id: 'pehd', d: 63, e: 5.8, couleur: '#1e2328', interieur: '#2a3037', bandes: '#1f86d6', y: -1.05, z: 0.9, x: -0.2, delai: 0.18 },
  // PPR Ø32, vert (fiche Tubes PPR)
  { id: 'ppr', d: 32, e: 4.4, couleur: '#3f9a55', interieur: '#2f7a42', y: -1.6, z: 1.9, x: 0.6, delai: 0.5 },
]

const pad = (n: number) => String(n).padStart(2, '0')

/** Marquage au format SIPPEC : sigle, pays, matière, D × e, PN, norme, date, heure */
export function marquage(date = new Date()) {
  const j = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${String(date.getFullYear()).slice(2)}`
  const h = `${pad(date.getHours())}:${pad(date.getMinutes())}`
  return `SIPPEC  RCI  PVC-U  110 × 6,6  PN16  ISO 1452-2  ${j}  ${h}`
}
