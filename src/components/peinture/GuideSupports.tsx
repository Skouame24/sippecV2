'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import type { CartePeinture } from '@/lib/peinture'

export type SupportVue = {
  id: string
  nom: string
  question: string
  image: string
  texte: string
  couches: { role: string; texte: string; produits: CartePeinture[] }[]
}

/**
  « Quel support ? » : on choisit ce qu'on peint, le système conseillé s'affiche couche par couche,
  chaque produit renvoie à sa fiche. Onglets accessibles au clavier (flèches, Début, Fin).
*/
export default function GuideSupports({
  supports,
  textes,
}: {
  supports: SupportVue[]
  textes: { label: string; etape: string; devis: string; devisHref: string }
}) {
  const [actif, setActif] = useState(0)
  const base = useId()
  const onglets = useRef<(HTMLButtonElement | null)[]>([])
  const s = supports[actif]
  const choisir = (i: number) => {
    setActif(i)
    // Sur téléphone, les onglets défilent à l'horizontale : garder l'onglet choisi en vue
    onglets.current[i]?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' })
  }

  const clavier = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = supports.length
    const cible =
      e.key === 'ArrowDown' || e.key === 'ArrowRight'
        ? (actif + 1) % n
        : e.key === 'ArrowUp' || e.key === 'ArrowLeft'
          ? (actif - 1 + n) % n
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : -1
    if (cible < 0) return
    e.preventDefault()
    choisir(cible)
    onglets.current[cible]?.focus()
  }

  return (
    <div className="guide-supports">
      <div className="guide-supports__onglets" role="tablist" aria-label={textes.label} aria-orientation="vertical">
        {supports.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              onglets.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${base}-o-${x.id}`}
            aria-selected={i === actif}
            aria-controls={`${base}-p`}
            tabIndex={i === actif ? 0 : -1}
            onClick={() => choisir(i)}
            onKeyDown={clavier}
          >
            <span className="guide-supports__num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <b>{x.nom}</b>
              <small>{x.question}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="guide-supports__panneau" role="tabpanel" id={`${base}-p`} aria-labelledby={`${base}-o-${s.id}`} key={s.id}>
        <div className="guide-supports__tete">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.image} alt="" loading="lazy" decoding="async" />
          <div>
            <h3>{s.nom}</h3>
            <p>{s.texte}</p>
          </div>
        </div>
        <ol className="guide-supports__couches" style={{ ['--n' as string]: s.couches.length }}>
          {s.couches.map((c, i) => (
            <li key={c.role}>
              <p className="guide-supports__role">
                <span aria-hidden="true">{i + 1}</span>
                {textes.etape} {i + 1} · {c.role}
              </p>
              <p className="guide-supports__geste">{c.texte}</p>
              <ul>
                {c.produits.map((p) => (
                  <li key={p.slug}>
                    <Link href={p.href} className="guide-supports__produit">
                      <span className="guide-supports__vignette" aria-hidden="true">
                        {p.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.image} alt="" loading="lazy" decoding="async" />
                        )}
                      </span>
                      <span className="guide-supports__infos">
                        <b>{p.nom}</b>
                        <small>{[p.etiquettes[0], p.rendement].filter(Boolean).join(' · ')}</small>
                      </span>
                      <span className="guide-supports__fleche" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="guide-supports__pied">
          <Link href={textes.devisHref} className="btn">
            {textes.devis}
          </Link>
        </p>
      </div>
    </div>
  )
}
