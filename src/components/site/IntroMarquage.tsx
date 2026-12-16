'use client'

import { useEffect, useRef } from 'react'

/**
  Intro « le marquage » : à la première arrivée sur l'accueil, le tube défile sous une tête fixe qui imprime
  le marquage SIPPEC, comme sur la ligne d'extrusion ; puis le rideau se lève sur le tube 3D du hero,
  qui reprend le même marquage. Une fois par visite, 2,5 s au plus ; « Passer », une touche, la molette
  ou le doigt l'arrêtent. Le script du layout la masque d'avance (déjà vue, autre page d'arrivée,
  mouvement réduit) ; sans JavaScript, l'animation CSS la retire seule. La page est déjà rendue dessous.
*/

// Même texte que MARQUAGE dans components/da/scenes.js (le tube du hero)
const MARQUAGE = 'SIPPEC  PVC-U  110 × 6,6  PN16  ISO 1452-2:2009  AGRÉMENT ONEP  CÔTE D’IVOIRE'

const lever = () => {
  const h = document.documentElement
  if (h.dataset.intro !== 'vu') h.dataset.intro = 'sortie'
}

export default function IntroMarquage({ passer }: { passer: string }) {
  const rideau = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const h = document.documentElement
    const el = rideau.current
    if (!el || h.dataset.intro === 'vu') return
    // Le rideau commence à se lever : le tube du hero imprime à son tour
    const debut = (e: AnimationEvent) => {
      if (e.target === el && e.animationName.startsWith('intro-leve')) window.dispatchEvent(new Event('sippec:intro-leve'))
    }
    const fin = (e: AnimationEvent) => {
      if (e.target === el && e.animationName.startsWith('intro-leve')) h.dataset.intro = 'vu'
    }
    el.addEventListener('animationstart', debut)
    el.addEventListener('animationend', fin)
    const gestes = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const
    gestes.forEach((g) => window.addEventListener(g, lever, { passive: true }))
    return () => {
      el.removeEventListener('animationstart', debut)
      el.removeEventListener('animationend', fin)
      gestes.forEach((g) => window.removeEventListener(g, lever))
    }
  }, [])

  return (
    <div ref={rideau} className="intro" style={{ '--n': MARQUAGE.length } as React.CSSProperties}>
      <div className="intro-tube" aria-hidden="true">
        <span className="intro-imprime">
          <span className="intro-texte marquage">{MARQUAGE}</span>
        </span>
        <span className="intro-tete" />
      </div>
      <button type="button" className="intro-passer btn btn-sur-nuit btn-petit" onClick={lever}>
        {passer}
      </button>
    </div>
  )
}
