'use client'

import Link from 'next/link'
import { useRef, useState, type KeyboardEvent } from 'react'

export type DifferenceVue = {
  id: string
  court: string
  titre: string
  texte: string
  preuves: { valeur: string; legende: string }[]
  visuel: { type: 'photo' | 'detoure' | 'trio' | 'carte'; src?: string; alt: string }
  lien: { libelle: string; href: string }
}

/** Les quatre objets du « trio » : un produit par métier, posés ensemble sur le blanc */
const TRIO = [
  { src: '/media/finition/plaques/plakivoire-standard.webp', classe: 'plaque' },
  { src: '/media/peinture/pots/royal-vinylique-mat.webp', classe: 'pot' },
  { src: '/media/finition/sacs/sac-ivoire.webp', classe: 'sac' },
  { src: '/media/repli/tube-fiche.webp', classe: 'tube' },
]

/*
  « Ce qui nous différencie » : à gauche, les six raisons en onglets (flèches du clavier, Début, Fin) ;
  à droite, la raison choisie avec son visuel, son texte, ses preuves chiffrées et son lien.
  Toutes les raisons restent dans la page (lisibles sans script) ; une seule est affichée.
*/
export default function Differences({ items, titre, sur, intro, preuve }: { items: DifferenceVue[]; titre: string; sur: string; intro: string; preuve: string }) {
  const [actif, setActif] = useState(0)
  const onglets = useRef<(HTMLButtonElement | null)[]>([])
  const num = (k: number) => String(k + 1).padStart(2, '0')

  const aller = (k: number, focus = false) => {
    const n = (k + items.length) % items.length
    setActif(n)
    if (focus) onglets.current[n]?.focus()
  }
  const clavier = (e: KeyboardEvent) => {
    const k = { ArrowDown: actif + 1, ArrowRight: actif + 1, ArrowUp: actif - 1, ArrowLeft: actif - 1, Home: 0, End: items.length - 1 }[e.key]
    if (k === undefined) return
    e.preventDefault()
    aller(k, true)
  }

  return (
    <div className="differences">
      <aside className="differences__sommaire">
        <p className="differences__sur">{sur}</p>
        <h2 id="titre-differences">{titre}</h2>
        <p className="differences__intro">{intro}</p>
        <div role="tablist" aria-orientation="vertical" aria-labelledby="titre-differences" className="differences__onglets" onKeyDown={clavier}>
          {items.map((d, k) => (
            <button
              key={d.id}
              ref={(el) => {
                onglets.current[k] = el
              }}
              type="button"
              role="tab"
              id={`onglet-${d.id}`}
              aria-selected={k === actif}
              aria-controls={`difference-${d.id}`}
              tabIndex={k === actif ? 0 : -1}
              onClick={() => aller(k)}
            >
              <span className="num">{num(k)}</span>
              {d.court}
            </button>
          ))}
        </div>
      </aside>
      <div className="differences__liste">
        {items.map((d, k) => (
          <article
            key={d.id}
            id={`difference-${d.id}`}
            role="tabpanel"
            aria-labelledby={`onglet-${d.id}`}
            hidden={k !== actif}
            tabIndex={0}
            className="difference scroll-mt-28"
          >
            <div className={`difference__visuel difference__visuel--${d.visuel.type}`}>
              <span className="difference__numero" aria-hidden="true">
                {num(k)} / {num(items.length - 1)}
              </span>
              {d.visuel.type === 'trio' ? (
                <span className="difference__trio" role="img" aria-label={d.visuel.alt}>
                  {TRIO.map((o) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={o.classe} src={o.src} alt="" loading="lazy" decoding="async" className={o.classe} />
                  ))}
                </span>
              ) : (
                <span className="difference__cadre">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.visuel.src} alt={d.visuel.alt} loading="lazy" decoding="async" />
                </span>
              )}
            </div>
            <div className="difference__texte">
              <h3>{d.titre}</h3>
              <p>{d.texte}</p>
              <dl className="difference__preuves" aria-label={preuve}>
                {d.preuves.map((p) => (
                  <div key={p.valeur}>
                    <dt className="num">{p.valeur}</dt>
                    <dd>{p.legende}</dd>
                  </div>
                ))}
              </dl>
              <p className="difference__actions">
                <Link href={d.lien.href} className="difference__lien">
                  {d.lien.libelle} <span aria-hidden="true">›</span>
                </Link>
                <button type="button" className="difference__suivante" onClick={() => aller(k + 1, true)}>
                  {num((k + 1) % items.length)} · {items[(k + 1) % items.length].court} <span aria-hidden="true">→</span>
                </button>
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
