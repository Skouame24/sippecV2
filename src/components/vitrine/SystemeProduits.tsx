'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/*
  Système de produits, bord à bord : une colonne par usage, et derrière, la photo ou la vidéo
  de la colonne survolée (ou touchée). La colonne active déplie son texte et son lien.
*/

export type Usage = { id: string; nom: string; texte: string; href: string; image: string; video?: string; icone: keyof typeof ICONES; couleur: string }

const trait = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const ICONES = {
  robinet: (
    <svg viewBox="0 0 32 32" {...trait}>
      <path d="M5 11h12a4 4 0 0 1 4 4v3M5 8v6M9 11V8h6v3M21 22c0 1.6-1.1 3-2 3s-2-1.4-2-3 2-4 2-4 2 2.4 2 4Z" />
    </svg>
  ),
  forage: (
    <svg viewBox="0 0 32 32" {...trait}>
      <path d="M4 10h24M16 10v16M12 14l4-4 4 4M9 26c2-1.5 4.5-1.5 7 0s5 1.5 7 0M13 18h6M13 22h6" />
    </svg>
  ),
  station: (
    <svg viewBox="0 0 32 32" {...trait}>
      <path d="M4 20c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2M4 25c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2M8 15V7h16v8M12 11h8" />
    </svg>
  ),
  cuve: (
    <svg viewBox="0 0 32 32" {...trait}>
      <path d="M8 9c0-1.7 3.6-3 8-3s8 1.3 8 3v15c0 1.7-3.6 3-8 3s-8-1.3-8-3Z" />
      <path d="M8 9c0 1.7 3.6 3 8 3s8-1.3 8-3M8 15c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5M13 4h6" />
    </svg>
  ),
  cable: (
    <svg viewBox="0 0 32 32" {...trait}>
      <path d="M4 22h8a4 4 0 0 0 4-4v-4a4 4 0 0 1 4-4h8M4 26h8M20 6h8M17 15l-2 3h3l-2 3" />
    </svg>
  ),
  rouleau: (
    <svg viewBox="0 0 32 32" {...trait}>
      <path d="M6 6h16a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM24 9.5h3v6H15v4M13 19.5h4v8h-4Z" />
    </svg>
  ),
  plaque: (
    <svg viewBox="0 0 32 32" {...trait}>
      <path d="M7 5h12v17H7ZM19 9l6 2v15l-12-2M4 27h24M10 9h6" />
    </svg>
  ),
} satisfies Record<string, ReactNode>

export default function SystemeProduits({ usages, sur, titre, decouvrir }: { usages: Usage[]; sur: string; titre: ReactNode; decouvrir: string }) {
  const [actif, setActif] = useState(0)
  const videos = useRef<(HTMLVideoElement | null)[]>([])
  const zone = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  // Les vidéos ne se chargent qu'une fois la section à l'écran
  useEffect(() => {
    const el = zone.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    videos.current.forEach((v, i) => {
      if (!v) return
      if (i === actif && visible && !reduit) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src
        v.play().catch(() => {})
      } else v.pause()
    })
  }, [actif, visible])

  return (
    <section ref={zone} className="v-systeme" aria-label={sur} style={{ ['--u' as string]: usages[actif].couleur }}>
      <div className="fonds" aria-hidden="true">
        {usages.map((u, i) => (
          <div key={u.id} className="fond" data-actif={i === actif}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u.image} alt="" loading="lazy" />
            {u.video && (
              <video
                ref={(el) => {
                  videos.current[i] = el
                }}
                data-src={u.video}
                muted
                loop
                playsInline
                preload="none"
              />
            )}
          </div>
        ))}
        <span className="voile" />
      </div>

      <div className="tete v-conteneur">
        <p className="v-sur">{sur}</p>
        <h2 className="titre">{titre}</h2>
      </div>

      <ul className="colonnes">
        {usages.map((u, i) => (
          <li key={u.id} data-actif={i === actif} onMouseEnter={() => setActif(i)}>
            <Link href={u.href} onFocus={() => setActif(i)}>
              <span className="ic" aria-hidden="true">
                {ICONES[u.icone]}
              </span>
              <b>{u.nom}</b>
              <span className="plus">
                <span className="texte">{u.texte}</span>
                <span className="cta">
                  {decouvrir}
                  <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
                    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
