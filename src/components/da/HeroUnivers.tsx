'use client'

import type { ReactNode } from 'react'
import { useScene } from './useScene'
import { COULEUR_UNIVERS } from './couleurs'
import Repli from './Repli'

/** Hero d'un univers : la couleur et l'objet 3D du portail, en grand ; le texte à gauche, l'objet à droite. */
export default function HeroUnivers({ id, children }: { id: 'plasturgie' | 'peinture' | 'finition'; children: ReactNode }) {
  const { zone } = useScene((el, m) => m.monterPortail(el))
  return (
    <div ref={zone} className="hero-univers" style={{ background: COULEUR_UNIVERS[id] }}>
      <Repli nom={`univers-${id}`} prioritaire />
      <canvas aria-hidden="true" />
      <div data-univers={id} className="univers">
        <div className="texte">
          <div className="max-w-[46rem] lg:max-w-[min(46rem,52%)]">{children}</div>
        </div>
      </div>
    </div>
  )
}
