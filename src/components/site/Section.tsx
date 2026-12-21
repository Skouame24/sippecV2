import type { ComponentProps } from 'react'
import Bord, { type FormeBord } from './Bord'

/*
  Section d'une page intérieure, dans son « monde » de couleur. Le bord (courbe, dents ou coulure)
  appartient à la section : il reprend son fond et mord sur le bas de la section précédente.
  Fonds : platre (fond de page, grain), blanc, ivoire (grain), voile, encre (nuit, trame de points).
*/
const FONDS = {
  platre: { section: '', bord: 'bg-platre grain' },
  blanc: { section: 'bg-blanc', bord: 'bg-blanc' },
  ivoire: { section: 'bg-lin', bord: 'bg-lin' },
  voile: { section: 'bg-nuage', bord: 'bg-nuage' },
  encre: { section: 'bg-encre text-platre trame', bord: 'bg-encre trame' },
} as const

export type Fond = keyof typeof FONDS

const AVEC_BORDS = false

export default function Section({
  fond = 'platre',
  bord,
  sens,
  className = '',
  children,
  ...reste
}: ComponentProps<'section'> & { fond?: Fond; bord?: FormeBord; sens?: 1 | -1 }) {
  const f = FONDS[fond]
  return (
    <section {...reste} className={`${f.section} ${className}`.trim()}>
      {/* Refonte du 19/12/2026 : plus de bords découpés (courbe, dents, coulure), les sections se suivent à plat */}
      {bord && AVEC_BORDS && <Bord forme={bord} sens={sens} className={f.bord} />}
      {children}
    </section>
  )
}
