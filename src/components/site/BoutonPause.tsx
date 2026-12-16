'use client'

import { basculerPause, usePause } from './pause'

/** Met en pause tout ce qui bouge seul sur la page (titre, rangées de produits, récit, mur). */
export default function BoutonPause({ pause, lecture, className = '' }: { pause: string; lecture: string; className?: string }) {
  const p = usePause()
  return (
    <button type="button" className={`bouton-pause ${className}`} onClick={basculerPause}>
      {p ? (
        <svg viewBox="0 0 14 14" aria-hidden="true">
          <path d="M3.5 2v10l8.5-5z" fill="currentColor" />
        </svg>
      ) : (
        <svg viewBox="0 0 14 14" aria-hidden="true">
          <path d="M3.5 2h2.5v10H3.5zM8 2h2.5v10H8z" fill="currentColor" />
        </svg>
      )}
      {p ? lecture : pause}
    </button>
  )
}
