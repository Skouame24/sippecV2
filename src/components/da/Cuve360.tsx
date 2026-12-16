'use client'

import type { ReactNode } from 'react'
import { useState } from 'react'
import { useScene } from './useScene'
import Repli from './Repli'

/** Signature 2 : la cuve Roto Cuve ou Roto Pro, à faire tourner du doigt, à la souris, aux boutons ou aux flèches du clavier. */
export default function Cuve360({
  children,
  textes,
}: {
  children: ReactNode
  textes: { cuve: string; pro: string; choix: string; indice: string; label: string; gauche: string; droite: string }
}) {
  const [modele, setModele] = useState<'cuve' | 'pro'>('cuve')
  const { zone, instance } = useScene((el, m) => m.monterCuve(el, { modele: 'cuve' }))
  const choisir = (m: 'cuve' | 'pro') => {
    setModele(m)
    instance.current?.changer(m)
  }
  const tourner = (sens: 1 | -1) => instance.current?.tourner(sens)
  // Flèches gauche et droite : la cuve tourne aussi quand l'un des deux boutons a le focus
  const clavier = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      tourner(e.key === 'ArrowLeft' ? 1 : -1)
    }
  }
  return (
    <div className="grille items-start">
      <div className="lg:col-span-4">
        {children}
        <div className="flex flex-wrap gap-2.5 mt-7" role="group" aria-label={textes.choix}>
          <button type="button" className="btn btn-trait btn-petit" aria-pressed={modele === 'cuve'} onClick={() => choisir('cuve')}>
            {textes.cuve}
          </button>
          <button type="button" className="btn btn-trait btn-petit" aria-pressed={modele === 'pro'} onClick={() => choisir('pro')}>
            {textes.pro}
          </button>
        </div>
      </div>
      <div ref={zone} className="scene-cuve lg:col-span-8 max-lg:mt-6 max-lg:-mx-[var(--marge)]">
        <Repli nom="cuve" />
        <canvas role="img" aria-label={textes.label} />
        <div className="cuve-commandes">
          <button type="button" className="cuve-tourner" aria-label={textes.gauche} onClick={() => tourner(1)} onKeyDown={clavier}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5.2 7.4A6 6 0 1 1 4 11.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M4.4 3.6v4.2h4.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="indice m-0">{textes.indice}</p>
          <button type="button" className="cuve-tourner" aria-label={textes.droite} onClick={() => tourner(-1)} onKeyDown={clavier}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M14.8 7.4A6 6 0 1 0 16 11.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M15.6 3.6v4.2h-4.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
