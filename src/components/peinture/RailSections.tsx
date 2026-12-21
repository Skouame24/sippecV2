'use client'

import { useEffect, useState } from 'react'

/**
  Rail vertical à gauche, façon Sapec : le nom de la section à l'écran, la suivante en retrait.
  Lit les sections marquées data-rail (libellé) et data-ton (clair ou sombre, pour la couleur du texte).
  Décoratif pour les lecteurs d'écran (les titres de section portent déjà l'information) ; grands écrans seulement.
*/
export default function RailSections() {
  const [etat, setEtat] = useState<{ actif: string; suivant?: string; ton: string }>({ actif: '', ton: 'sombre' })

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-rail]')]
    if (sections.length === 0) return
    let cadre = 0
    const lire = () => {
      cadre = 0
      const milieu = window.innerHeight / 2
      // La dernière section qui couvre le milieu de l'écran : les sections épinglées restent dessous
      let i = sections.findLastIndex((s) => {
        const r = s.getBoundingClientRect()
        return r.top <= milieu && r.bottom > milieu
      })
      if (i < 0) i = 0
      const s = sections[i]
      const n = sections[i + 1]
      setEtat({
        actif: s.dataset.rail ?? '',
        ton: s.dataset.ton ?? 'clair',
        suivant: n?.dataset.rail,
      })
    }
    const planifier = () => {
      if (!cadre) cadre = requestAnimationFrame(lire)
    }
    lire()
    window.addEventListener('scroll', planifier, { passive: true })
    window.addEventListener('resize', planifier)
    return () => {
      window.removeEventListener('scroll', planifier)
      window.removeEventListener('resize', planifier)
      if (cadre) cancelAnimationFrame(cadre)
    }
  }, [])

  if (!etat.actif) return null
  return (
    <div className="rail-sections" data-ton={etat.ton} aria-hidden="true">
      <span className="rail-sections__actif" key={etat.actif}>
        {etat.actif}
      </span>
      {etat.suivant && <span className="rail-sections__suivant">{etat.suivant}</span>}
      <span className="rail-sections__trait" />
    </div>
  )
}
