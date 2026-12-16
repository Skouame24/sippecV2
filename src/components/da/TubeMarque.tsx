'use client'

import { useEffect } from 'react'
import { useScene } from './useScene'

export type CotesTube = {
  diametre: string
  diametreLegende: string
  paroi: string
  paroiLegende: string
  emboiture: string
  emboitureLegende: string
}

/** Tube SIPPEC modélisé en 3D : le marquage s'imprime à l'écran, les cotes suivent le tube. */
export default function TubeMarque({
  texte,
  cotes,
  label,
  couleur,
  encre,
  cadrage = 'hero',
  rejouer,
  className = '',
}: {
  texte?: string
  cotes: CotesTube
  label: string
  couleur?: string
  encre?: string
  cadrage?: 'hero' | 'centre'
  rejouer?: string
  className?: string
}) {
  const { zone, instance } = useScene((el, m) => m.monterOuverture(el, { texte, couleur, encre, cadrage }))

  useEffect(() => {
    if (texte) instance.current?.marquer(texte)
  }, [texte, instance])

  // L'intro « le marquage » passe la main : le tube 3D reprend l'impression quand le rideau se lève
  useEffect(() => {
    const reprendre = () => instance.current?.rejouer()
    window.addEventListener('sippec:intro-leve', reprendre)
    return () => window.removeEventListener('sippec:intro-leve', reprendre)
  }, [instance])

  return (
    <div ref={zone} className={`scene-tube ${className}`} role="img" aria-label={label}>
      <canvas aria-hidden="true" />
      <div className="calque" aria-hidden="true">
        <svg>
          <g />
        </svg>
        <div className="cote" data-cote="diametre">
          {cotes.diametre}
          <small>{cotes.diametreLegende}</small>
        </div>
        <div className="cote" data-cote="paroi">
          {cotes.paroi}
          <small>{cotes.paroiLegende}</small>
        </div>
        <div className="cote" data-cote="emboiture">
          {cotes.emboiture}
          <small>{cotes.emboitureLegende}</small>
        </div>
      </div>
      {rejouer && (
        <button
          type="button"
          onClick={() => instance.current?.rejouer()}
          className="cible absolute right-[var(--marge)] bottom-4 pointer-coarse:bottom-1 z-10 text-[14px] font-semibold lien"
        >
          {rejouer}
        </button>
      )}
    </div>
  )
}
