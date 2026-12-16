'use client'

import { useEffect, useRef, useState } from 'react'

export type PageLivre =
  | { type: 'couverture'; haut: string; titre: string; bas: string }
  | { type: 'produit'; titre: string; image?: string; cadrage?: string; donnees: [string, string][] }
  | { type: 'faces'; titre: string; faces: string[]; donnees: [string, string][] }

/** Brochure feuilletable : les pages tournent en 3D, au clic, au clavier (flèches) ou avec les boutons. */
export default function Brochure({
  feuilles,
  textes,
}: {
  feuilles: [PageLivre, PageLivre][]
  textes: { prec: string; suiv: string; etapes: string[]; label: string }
}) {
  const [etape, setEtape] = useState(0)
  const [tournee, setTournee] = useState(-1)
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => {
    if (minuterie.current) clearTimeout(minuterie.current)
  }, [])

  const aller = (sens: number) => {
    const n = Math.min(feuilles.length, Math.max(0, etape + sens))
    if (n === etape) return
    setTournee(sens > 0 ? etape : etape - 1)
    setEtape(n)
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (minuterie.current) clearTimeout(minuterie.current)
    minuterie.current = setTimeout(() => setTournee(-1), reduit ? 0 : 960)
  }
  const decalage = etape === 0 ? 'translateX(-25%)' : etape === feuilles.length ? 'translateX(25%)' : 'none'

  return (
    <div className="grid gap-[18px]">
      <div
        className="livre"
        tabIndex={0}
        role="group"
        aria-label={textes.label}
        style={{ transform: decalage, transition: 'transform .95s var(--ease-fluide)' }}
        onClick={(e) => {
          const b = e.currentTarget.getBoundingClientRect()
          aller(e.clientX > b.left + b.width / 2 ? 1 : -1)
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); aller(1) }
          if (e.key === 'ArrowLeft') { e.preventDefault(); aller(-1) }
        }}
      >
        {feuilles.map(([recto, verso], i) => (
          <div
            key={i}
            className={`feuille ${i < etape ? 'tournee' : ''}`}
            style={{ zIndex: i === tournee ? 20 : i < etape ? 10 + i : 10 - i }}
          >
            <Page p={recto} />
            <Page p={verso} verso />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <button type="button" className="btn btn-trait btn-petit" onClick={() => aller(-1)} disabled={etape === 0}>
          {textes.prec}
        </button>
        <button type="button" className="btn btn-trait btn-petit" onClick={() => aller(1)} disabled={etape === feuilles.length}>
          {textes.suiv}
        </button>
        <span className="ml-auto text-[14px] second" aria-live="polite">
          {textes.etapes[etape]}
        </span>
      </div>
    </div>
  )
}

function Page({ p, verso = false }: { p: PageLivre; verso?: boolean }) {
  const cls = `page-livre ${verso ? 'verso' : ''}`
  if (p.type === 'couverture')
    return (
      <div className={`${cls} couverture`}>
        <span className="m">{p.haut}</span>
        <h3>{p.titre}</h3>
        <span className="m">{p.bas}</span>
      </div>
    )
  return (
    <div className={cls}>
      <h3>{p.titre}</h3>
      {p.type === 'produit' ? (
        <div className="img" style={{ backgroundImage: p.image ? `url(${p.image})` : undefined, ...(p.cadrage ? { backgroundSize: p.cadrage } : {}) }} />
      ) : (
        <div className="flex gap-1.5 flex-1 my-3">
          {p.faces.map((f) => (
            <i key={f} className="flex-1 rounded-[2px]" style={{ background: f }} />
          ))}
        </div>
      )}
      <dl>
        {p.donnees.map(([k, v]) => (
          <div key={k} className="contents">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
