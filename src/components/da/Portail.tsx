'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useScene } from './useScene'

export type PanneauUnivers = {
  id: 'plasturgie' | 'peinture' | 'finition'
  nom: string
  gamme: string
  resume: string
  familles: string[]
  href: string
  voir: string
  total: string
}

/** Signature 1 : les trois univers dans un seul canvas. Survol : l'objet réagit ; clic : le panneau s'ouvre. */
export default function Portail({ panneaux, textes }: { panneaux: PanneauUnivers[]; textes: { ouvrir: string; fermer: string; ouvrirUnivers: string } }) {
  const [actif, setActif] = useState<string | null>(null)
  const { zone } = useScene((el, m) => m.monterPortail(el))

  useEffect(() => {
    if (!actif) return
    const touche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActif(null)
    }
    addEventListener('keydown', touche)
    return () => removeEventListener('keydown', touche)
  }, [actif])

  return (
    <div ref={zone} className={`triptyque ${actif ? 'ouvert' : ''}`}>
      <canvas aria-hidden="true" />
      <button type="button" className="btn btn-plein btn-petit fermer" onClick={() => setActif(null)}>
        {textes.fermer}
      </button>
      {panneaux.map((p) => (
        <article key={p.id} data-univers={p.id} className={`univers ${actif === p.id ? 'actif' : ''}`}>
          <button
            type="button"
            className="ouvrir"
            aria-expanded={actif === p.id}
            aria-controls={`detail-${p.id}`}
            onClick={() => setActif((a) => (a === p.id ? null : p.id))}
          >
            <span className="sr-only">
              {textes.ouvrirUnivers} {p.nom}
            </span>
          </button>
          <div className="texte">
            <div>
              <h3>{p.nom}</h3>
              <p className="gamme">{p.gamme}</p>
            </div>
            <div className="detail" id={`detail-${p.id}`}>
              <p>{p.resume}</p>
              <ul>
                {p.familles.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href={p.href} className="btn btn-plein" tabIndex={actif === p.id ? 0 : -1}>
                {p.voir}
              </Link>
            </div>
            <div className="bas">
              <span className="action">{textes.ouvrir}</span>
              <span className="num text-[1.15rem]">{p.total}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
