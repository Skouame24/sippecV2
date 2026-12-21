'use client'

/* Le rayon peinture : un onglet par famille de la brochure, quatre pots par onglet, sur fond clair */
import Link from 'next/link'
import { useId, useRef, useState, type KeyboardEvent } from 'react'

export type Pot = { slug: string; nom: string; detail: string; href: string; image: string }
export type RayonAffiche = { id: string; nom: string; pots: Pot[] }

export default function RayonPeinture({ rayons, label }: { rayons: RayonAffiche[]; label: string }) {
  const [actif, setActif] = useState(0)
  const id = useId()
  const onglets = useRef<(HTMLButtonElement | null)[]>([])

  // Flèches gauche et droite pour passer d'un onglet à l'autre (motif « onglets » de l'ARIA)
  const clavier = (e: KeyboardEvent) => {
    const n = rayons.length
    const cible = e.key === 'ArrowRight' ? (actif + 1) % n : e.key === 'ArrowLeft' ? (actif - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1
    if (cible < 0) return
    e.preventDefault()
    setActif(cible)
    onglets.current[cible]?.focus()
  }

  const r = rayons[actif]
  return (
    <div>
      <div role="tablist" aria-label={label} className="v-onglets" onKeyDown={clavier}>
        {rayons.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              onglets.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${id}-o-${x.id}`}
            aria-selected={i === actif}
            aria-controls={`${id}-p`}
            tabIndex={i === actif ? 0 : -1}
            onClick={() => setActif(i)}
          >
            {x.nom}
          </button>
        ))}
      </div>
      <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-o-${r.id}`} className="v-rayon mt-8">
        {r.pots.map((p, k) => (
          <Link key={`${r.id}-${p.slug}`} href={p.href} className="v-pot" style={{ animationDelay: `${k * 70}ms` }}>
            <span className="img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" loading="lazy" />
            </span>
            <b>{p.nom}</b>
            <small>{p.detail}</small>
          </Link>
        ))}
      </div>
    </div>
  )
}
