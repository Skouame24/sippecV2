'use client'

import { useId, useMemo, useState } from 'react'
import { COULEUR_UNIVERS } from '@/components/da/couleurs'

export type FicheLigne = {
  slug: string
  nom: string
  univers: string
  universId: 'plasturgie' | 'peinture' | 'finition'
  famille: string
  poids: string
  disponible: boolean
}

const normaliser = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/** Index des fiches PDF : recherche instantanée, filtre par métier, téléchargement direct. */
export default function RechercheFiches({
  fiches,
  limite,
  t,
  tous = 'Toutes',
  unites = { produits: ['produit', 'produits'], fiches: ['fiche à télécharger', 'fiches à télécharger'] },
}: {
  fiches: FicheLigne[]
  limite?: number
  t: { recherche: string; placeholder: string; vide: string; telecharger: string; indisponible: string }
  tous?: string
  /** Singulier puis pluriel. */
  unites?: { produits: [string, string]; fiches: [string, string] }
}) {
  const id = useId()
  const [q, setQ] = useState('')
  const [metier, setMetier] = useState<FicheLigne['universId'] | ''>('')
  const metiers = useMemo(() => [...new Map(fiches.map((f) => [f.universId, f.univers])).entries()], [fiches])
  const resultats = useMemo(() => {
    const n = normaliser(q.trim())
    const liste = fiches.filter((f) => (!metier || f.universId === metier) && (!n || normaliser(`${f.nom} ${f.famille} ${f.univers}`).includes(n)))
    return limite ? liste.slice(0, limite) : liste
  }, [q, metier, fiches, limite])

  const dispo = resultats.filter((f) => f.disponible).length
  const accord = (n: number, [un, plusieurs]: [string, string]) => `${n} ${n > 1 ? plusieurs : un}`

  const titre = (f: FicheLigne) => (
    <span className="min-w-0">
      <span className="block font-titre font-semibold text-[1.3rem] leading-tight">{f.nom}</span>
      <span className="flex items-center gap-2 mt-1 text-[13.5px] second">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-[1px]" style={{ background: COULEUR_UNIVERS[f.universId] }} />
        {f.univers}, {f.famille.toLowerCase()}
      </span>
    </span>
  )

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="champ">
          <label htmlFor={id}>{t.recherche}</label>
          <span className="saisie">
            <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.placeholder} autoComplete="off" />
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={t.recherche}>
          <button type="button" className="btn btn-trait btn-petit" aria-pressed={metier === ''} onClick={() => setMetier('')}>
            {tous}
          </button>
          {metiers.map(([m, nom]) => (
            <button key={m} type="button" className="btn btn-trait btn-petit" aria-pressed={metier === m} onClick={() => setMetier(m)}>
              <span aria-hidden="true" className="size-2.5 rounded-[1px]" style={{ background: COULEUR_UNIVERS[m] }} />
              {nom}
            </button>
          ))}
        </div>
      </div>

      <p className="m-0 mt-8 mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1" aria-live="polite">
        <span className="num text-[1.6rem] leading-none">{resultats.length}</span>
        <span className="text-[14px] second">
          {unites.produits[resultats.length > 1 ? 1 : 0]}, {accord(dispo, unites.fiches)}
        </span>
      </p>
      <ul className="m-0 p-0 list-none border-t border-encre">
        {resultats.map((f) => (
          <li key={f.slug} className="border-b border-trait">
            {f.disponible ? (
              <a
                href={`/fiches/${f.slug}.pdf`}
                download
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3.5 px-1 hover:bg-blanc hover:px-3 transition-[padding,background-color] duration-300"
              >
                {titre(f)}
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold whitespace-nowrap">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                  </svg>
                  <span className="group-hover:underline underline-offset-4 decoration-orange max-sm:sr-only">{t.telecharger}</span>
                  <span className="font-normal second">PDF, {f.poids}</span>
                </span>
              </a>
            ) : (
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3.5 px-1">
                {titre(f)}
                <span className="text-[14px] second">{t.indisponible}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
      {resultats.length === 0 && <p className="mt-5 second">{t.vide}</p>}
    </div>
  )
}
