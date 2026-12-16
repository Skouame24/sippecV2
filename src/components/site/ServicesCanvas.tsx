'use client'

import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import IconeService from './IconeService'

export type OngletService = { id: string; nom: string; texte: string; href: string; contenu: ReactNode }

/**
 * Les services SIPPEC dans un seul cadre : chaque onglet montre l'outil lui-même, utilisable sur place.
 * Le contenu change sans glissement : un fondu court, le cadre ne bouge pas.
 */
export default function ServicesCanvas({ onglets, ouvrir }: { onglets: OngletService[]; ouvrir: string }) {
  const [actif, setActif] = useState(onglets[0].id)
  const o = onglets.find((x) => x.id === actif) ?? onglets[0]

  return (
    <div className="cadre p-2 sm:p-3">
      <div role="tablist" className="flex gap-1 overflow-x-auto sans-barre p-1 rounded-[1.4rem] bg-papier">
        {onglets.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`onglet-${x.id}`}
            aria-selected={x.id === actif}
            aria-controls="panneau-service"
            onClick={() => setActif(x.id)}
            className={`flex-1 min-w-max inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[1.1rem] font-titre font-medium text-[0.9375rem] transition-[background-color,color,box-shadow] duration-200 ${
              x.id === actif ? 'bg-blanc text-encre shadow-[0_1px_0_rgba(22,24,27,0.05),0_8px_20px_-12px_rgba(22,24,27,0.35)]' : 'text-gris hover:text-encre'
            }`}
          >
            <IconeService id={x.id} className="size-[1.125rem]" />
            {x.nom}
          </button>
        ))}
      </div>
      <div id="panneau-service" role="tabpanel" aria-labelledby={`onglet-${o.id}`} className="p-3 sm:p-6 lg:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <p className="m-0 text-gris max-w-[52ch]">{o.texte}</p>
          <Link href={o.href} className="btn btn-trait !min-h-10">
            {ouvrir}
            <svg viewBox="0 0 16 16" className="fleche size-3.5" aria-hidden="true">
              <path d="M3 8h9M8.5 4 12.5 8l-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
        <div key={o.id} className="animate-[fondu_360ms_ease_both]">
          {o.contenu}
        </div>
      </div>
    </div>
  )
}
