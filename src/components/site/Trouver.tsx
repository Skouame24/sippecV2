'use client'

import Link from 'next/link'
import { useState } from 'react'
import { COULEUR_UNIVERS } from '@/components/da/couleurs'

type Univers = 'plasturgie' | 'peinture' | 'finition'
export type CarteTrouver = { slug: string; nom: string; famille: string; resume: string; image?: string; href: string; fiche?: string }
export type CategorieTrouver = {
  cle: string
  univers: Univers
  nom: string
  texte: string
  image?: string
  sous: { id: string; nom: string; produits: CarteTrouver[] }[]
}
export type DestinationTrouver = { id: 'interieur' | 'exterieur'; nom: string; texte: string; image: string; categories: CategorieTrouver[] }

type Textes = {
  q1: string
  q2: string
  q3: string
  resultat: string
  recommencer: string
  retour: string
  voir: string
  fiche: string
  devis: string
  devisTexte: string
  produits: string
  etape: string
}

/**
 * « Je choisis mon produit » : destination, ouvrage, usage, puis les produits SIPPEC qui conviennent.
 * Reprend le parcours de l'ancien site (Destination → Domaine → Solution) à partir de l'arborescence des solutions.
 * Avancement en trois segments ; chaque choix déjà fait reste un bouton pour y revenir.
 */
export default function Trouver({
  destinations,
  metiers,
  textes,
  devisHref,
  compact = false,
}: {
  destinations: DestinationTrouver[]
  metiers: Record<Univers, string>
  textes: Textes
  devisHref: string
  compact?: boolean
}) {
  const [dest, setDest] = useState<DestinationTrouver | null>(null)
  const [cat, setCat] = useState<CategorieTrouver | null>(null)
  const [sous, setSous] = useState<CategorieTrouver['sous'][number] | null>(null)

  const etape = !dest ? 1 : !cat ? 2 : !sous ? 3 : 4
  const choisirCat = (c: CategorieTrouver) => {
    setCat(c)
    setSous(c.sous.length === 1 ? c.sous[0] : null)
  }
  const recommencer = () => {
    setDest(null)
    setCat(null)
    setSous(null)
  }
  const retour = () => {
    if (sous && cat && cat.sous.length > 1) setSous(null)
    else if (cat) {
      setCat(null)
      setSous(null)
    } else setDest(null)
  }

  const question = [textes.q1, textes.q2, textes.q3, textes.resultat][etape - 1]
  const produits = sous?.produits ?? []

  return (
    <div>
      {/* Avancement : trois segments, le segment en cours en orange */}
      <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-[3px] ${n < etape ? 'bg-encre' : n === etape ? 'bg-orange' : 'bg-trait'}`} />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 min-h-[42px]">
        {/* Au résultat, plus de « Question 3 sur 3 » : une famille à une seule réponse saute la troisième question */}
        {etape < 4 && <span className="text-[14px] font-semibold second mr-2">{textes.etape.replace('{n}', String(etape))}</span>}
        {dest && (
          <button
            type="button"
            className="btn btn-trait btn-petit"
            onClick={() => {
              setCat(null)
              setSous(null)
            }}
          >
            {dest.nom}
          </button>
        )}
        {cat && (
          <button type="button" className="btn btn-trait btn-petit" onClick={() => setSous(cat.sous.length === 1 ? cat.sous[0] : null)}>
            <span aria-hidden="true" className="size-2.5 rounded-[1px]" style={{ background: COULEUR_UNIVERS[cat.univers] }} />
            {cat.nom}
          </button>
        )}
        {sous && cat && cat.sous.length > 1 && (
          <span className="btn btn-petit btn-plein pointer-events-none" aria-current="step">
            {sous.nom}
          </span>
        )}
        {etape > 1 && (
          <span className="ml-auto flex items-center gap-5 text-[15px] font-semibold">
            <button type="button" onClick={retour} className="lien cursor-pointer">
              {textes.retour}
            </button>
            <button type="button" onClick={recommencer} className="lien cursor-pointer second">
              {textes.recommencer}
            </button>
          </span>
        )}
      </div>

      <h3 className={`${compact ? 't-bloc' : 't-section text-[clamp(2rem,3.6vw,3.4rem)]'} mt-6 mb-8`} aria-live="polite">
        {question}
      </h3>

      <div key={etape + (cat?.cle ?? '') + (sous?.id ?? '')} className="motion-safe:animate-[fondu_280ms_ease_both]">
        {etape === 1 && (
          <ul className="grid gap-x-[var(--gouttiere)] gap-y-10 sm:grid-cols-2 m-0 p-0 list-none">
            {destinations.map((d) => (
              <li key={d.id}>
                <button type="button" onClick={() => setDest(d)} className="group block w-full text-left cursor-pointer">
                  <span className="block relative aspect-[16/10] overflow-hidden rounded-[2px] bg-voile">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={d.image}
                      alt=""
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-rigide)] group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="block mt-4 pb-4 t-bloc border-b border-trait transition-colors group-hover:border-encre">{d.nom}</span>
                  <span className="block mt-3 second max-w-[44ch]">{d.texte}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {etape === 2 && dest && (
          <ul className="grid gap-x-[var(--gouttiere)] sm:grid-cols-2 lg:grid-cols-3 m-0 p-0 list-none border-t border-encre">
            {dest.categories.map((c) => (
              <li key={c.cle}>
                <button type="button" onClick={() => choisirCat(c)} className="choix-ligne w-full h-full text-left py-4 px-3 flex items-start gap-3 cursor-pointer">
                  <span aria-hidden="true" className="mt-[0.4em] size-2.5 shrink-0 rounded-[1px]" style={{ background: COULEUR_UNIVERS[c.univers] }} />
                  <span className="min-w-0">
                    <span className="block font-titre font-semibold text-[1.3rem] leading-none">{c.nom}</span>
                    <span className="block text-[14px] second mt-1.5 leading-snug">{c.texte}</span>
                    <span className="block text-[13px] second mt-2">{metiers[c.univers]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {etape === 3 && cat && (
          <ul className="grid gap-x-[var(--gouttiere)] sm:grid-cols-2 lg:grid-cols-3 m-0 p-0 list-none border-t border-encre">
            {cat.sous.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => setSous(s)} className="choix-ligne w-full h-full text-left py-4 px-3 flex items-baseline justify-between gap-3 cursor-pointer">
                  <span className="font-titre font-semibold text-[1.3rem] leading-none">{s.nom}</span>
                  <span className="text-[14px] second whitespace-nowrap">
                    <span className="num text-[1.05rem] text-encre">{s.produits.length}</span> {s.produits.length > 1 ? textes.produits : textes.produits.replace(/s$/, '')}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {etape === 4 && (
          <>
            <ul className="liste-produits">
              {produits.map((p) => (
                <li key={p.slug}>
                  <span className="vignette" aria-hidden="true">
                    {p.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt="" loading="lazy" decoding="async" />
                    )}
                  </span>
                  <Link href={p.href} className="nom">
                    {p.nom}
                  </Link>
                  <span className="desc">{p.famille}</span>
                  {p.fiche && (
                    <a href={p.fiche} className="pdf" download>
                      {textes.fiche}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
              <p className="m-0 max-w-[52ch] second">{textes.devisTexte}</p>
              <Link href={`${devisHref}?produits=${produits.map((p) => p.slug).join(',')}`} className="btn">
                {textes.devis}
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
