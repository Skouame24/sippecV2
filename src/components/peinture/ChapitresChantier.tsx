'use client'

import Link from 'next/link'
import { useId, useRef, useState, type KeyboardEvent } from 'react'

export type ChapitreAffiche = {
  id: string
  titre: string
  texte: string
  scenes: { src: string; titre: string; cadrage?: string }[]
  produits: { href: string; nom: string; usage: string; image: string }[]
  lien?: { href: string; libelle: string }
}

type Textes = { ouvrages: string; produits: string; fiche: string; suivant: string; photo: string; sur: string }

const num = (i: number) => String(i + 1).padStart(2, '0')

/*
  Onglets d'ouvrages (flèches du clavier, Début, Fin) ; chaque panneau garde ses photos et ses produits.
  Tous les panneaux sont dans la page (lisibles sans JavaScript et par les moteurs), un seul est affiché.
*/
export default function ChapitresChantier({
  univers,
  rail,
  sur,
  titre,
  texte,
  chapitres,
  t,
}: {
  univers: string
  rail: string
  sur: string
  titre: string
  texte: string
  chapitres: ChapitreAffiche[]
  t: Textes
}) {
  const base = useId()
  const [actif, setActif] = useState(0)
  const [photos, setPhotos] = useState<number[]>(() => chapitres.map(() => 0))
  const onglets = useRef<(HTMLButtonElement | null)[]>([])
  const seul = chapitres.length === 1

  const aller = (i: number, focus = false) => {
    const n = (i + chapitres.length) % chapitres.length
    setActif(n)
    if (focus) onglets.current[n]?.focus()
  }
  const clavier = (e: KeyboardEvent) => {
    const k = { ArrowRight: actif + 1, ArrowDown: actif + 1, ArrowLeft: actif - 1, ArrowUp: actif - 1, Home: 0, End: chapitres.length - 1 }[e.key]
    if (k === undefined) return
    e.preventDefault()
    aller(k, true)
  }
  const choisirPhoto = (c: number, p: number) => setPhotos((l) => l.map((v, i) => (i === c ? p : v)))

  return (
    <section className="chantier" aria-labelledby={`${base}-titre`} data-rail={rail} data-ton="clair" data-u={univers}>
      <div className="conteneur">
        <header className="chantier__tete">
          <div>
            <p className="chantier__sur" data-revele="">
              {sur}
            </p>
            <h2 id={`${base}-titre`} data-revele="" style={{ ['--i' as string]: 1 }}>
              {titre}
            </h2>
          </div>
          <p className="chantier__texte" data-revele="" style={{ ['--i' as string]: 2 }}>
            {texte}
          </p>
        </header>

        {!seul && (
          <div className="chantier__onglets" role="tablist" aria-label={t.ouvrages} onKeyDown={clavier}>
            {chapitres.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => {
                  onglets.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${base}-onglet-${c.id}`}
                aria-selected={i === actif}
                aria-controls={`${base}-panneau-${c.id}`}
                tabIndex={i === actif ? 0 : -1}
                onClick={() => aller(i)}
              >
                <span className="chantier__num">{num(i)}</span>
                <span>{c.titre}</span>
              </button>
            ))}
          </div>
        )}

        {chapitres.map((c, i) => {
          const p = photos[i] ?? 0
          const scene = c.scenes[p] ?? c.scenes[0]
          return (
            <div
              key={c.id}
              id={`${base}-panneau-${c.id}`}
              className="chantier__chapitre"
              role={seul ? undefined : 'tabpanel'}
              aria-labelledby={seul ? undefined : `${base}-onglet-${c.id}`}
              hidden={i !== actif}
              tabIndex={seul ? undefined : 0}
            >
              <div className="chantier__visuel">
                <figure className="chantier__photo">
                  {c.scenes.map((s, k) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={s.src + k}
                      src={s.src}
                      alt={s.titre}
                      loading="lazy"
                      decoding="async"
                      data-actif={k === p ? '' : undefined}
                      aria-hidden={k === p ? undefined : true}
                      style={{ objectPosition: s.cadrage }}
                    />
                  ))}
                  <figcaption>
                    {c.scenes.length > 1 && (
                      <span className="chantier__compte">
                        {t.photo} {p + 1} {t.sur} {c.scenes.length}
                      </span>
                    )}
                    <span>{scene.titre}</span>
                  </figcaption>
                </figure>
                {c.scenes.length > 1 && (
                  <ul className="chantier__vignettes">
                    {c.scenes.map((s, k) => (
                      <li key={s.src + k}>
                        <button type="button" aria-pressed={k === p} aria-label={`${t.photo} ${k + 1} — ${s.titre}`} onClick={() => choisirPhoto(i, k)}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={s.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: s.cadrage }} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="chantier__fiche">
                {!seul && (
                  <p className="chantier__etape">
                    <span>{num(i)}</span> / {num(chapitres.length - 1)}
                  </p>
                )}
                <h3>{c.titre}</h3>
                <p className="chantier__besoin">{c.texte}</p>

                {c.produits.length > 0 && (
                  <>
                    <p className="chantier__label">{t.produits}</p>
                    <ul className="chantier__produits">
                      {c.produits.map((pr) => (
                        <li key={pr.href}>
                          <Link href={pr.href} className="chantier__produit">
                            <span className="chantier__pot">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={pr.image} alt="" loading="lazy" decoding="async" />
                            </span>
                            <span className="chantier__produit-texte">
                              <strong>{pr.nom}</strong>
                              <span>{pr.usage}</span>
                            </span>
                            <span className="chantier__fleche" aria-hidden="true">
                              →
                            </span>
                            <span className="sr-only">{t.fiche}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {c.lien && (
                  <Link href={c.lien.href} className="btn btn-orange chantier__action">
                    {c.lien.libelle}
                  </Link>
                )}

                {!seul && (
                  <button type="button" className="chantier__suivant" onClick={() => aller(i + 1, true)}>
                    <span>{t.suivant}</span>
                    <strong>{chapitres[(i + 1) % chapitres.length].titre}</strong>
                    <span aria-hidden="true">→</span>
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
