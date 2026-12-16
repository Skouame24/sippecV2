'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

export type OngletGamme = {
  id: string
  nom: string
  href: string
  produits: { nom: string; famille: string; href: string; image?: string; logo: boolean }[]
}

/** Toute la gamme par métier : onglets + rail horizontal à défilement aimanté. */
export default function RailGamme({ onglets, textes }: { onglets: OngletGamme[]; textes: { prec: string; suiv: string; voirTout: string } }) {
  const [actif, setActif] = useState(onglets[0]?.id)
  const rail = useRef<HTMLUListElement>(null)
  const [bords, setBords] = useState({ debut: true, fin: false })
  const onglet = onglets.find((o) => o.id === actif) ?? onglets[0]

  const maj = () => {
    const r = rail.current
    if (!r) return
    setBords({ debut: r.scrollLeft < 8, fin: r.scrollLeft + r.clientWidth >= r.scrollWidth - 8 })
  }

  useEffect(() => {
    rail.current?.scrollTo({ left: 0 })
    maj()
  }, [actif])

  const pousser = (sens: 1 | -1) => {
    const r = rail.current
    if (r) r.scrollBy({ left: sens * r.clientWidth * 0.85, behavior: 'smooth' })
  }

  return (
    <div>
      <div className="conteneur flex flex-wrap items-center gap-4 justify-between">
        <div role="tablist" className="inline-flex p-1.5 rounded-full bg-sable">
          {onglets.map((o) => (
            <button
              key={o.id}
              role="tab"
              type="button"
              aria-selected={o.id === actif}
              onClick={() => setActif(o.id)}
              className={`relative px-5 py-2.5 rounded-full text-[0.9375rem] font-medium transition-[background-color,color,box-shadow] duration-200 ${
                o.id === actif ? 'bg-blanc text-encre shadow-[0_6px_16px_-8px_rgba(22,24,27,0.5)]' : 'text-gris hover:text-encre'
              }`}
            >
              {o.nom}
              <span className="chiffres ml-2 text-xs opacity-70">{o.produits.length}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label={textes.prec} disabled={bords.debut} onClick={() => pousser(-1)} className="size-12 grid place-items-center rounded-full ring-1 ring-trait text-encre disabled:opacity-35 hover:bg-blanc active:scale-[0.96] transition">
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          <button type="button" aria-label={textes.suiv} disabled={bords.fin} onClick={() => pousser(1)} className="size-12 grid place-items-center rounded-full ring-1 ring-trait text-encre disabled:opacity-35 hover:bg-blanc active:scale-[0.96] transition">
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>

      <ul
        key={onglet.id}
        ref={rail}
        onScroll={maj}
        role="tabpanel"
        className="sans-barre mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 px-[max(var(--gouttiere),calc((100vw-90rem)/2+var(--gouttiere)))] scroll-px-[max(var(--gouttiere),calc((100vw-90rem)/2+var(--gouttiere)))]"
      >
        {onglet.produits.map((p, i) => (
          <li
            key={p.href}
            className="snap-start shrink-0 w-[62vw] sm:w-[15rem] animate-[mega-item_420ms_var(--ease-out)_both]"
            style={{ animationDelay: `${Math.min(i, 8) * 35}ms` }}
          >
            <Link href={p.href} className="carte-produit group block h-full rounded-[1.25rem_2.5rem_1.25rem_1.25rem] bg-blanc p-4">
              <span className="block aspect-square overflow-hidden rounded-2xl bg-blanc">
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`size-full object-contain ${p.logo ? 'p-8' : 'p-3 drop-shadow-[0_16px_14px_rgba(22,24,27,0.22)]'}`}
                  />
                )}
              </span>
              <span className="block font-titre font-medium text-encre leading-tight mt-4">{p.nom}</span>
              <span className="block text-sm text-gris mt-1">{p.famille}</span>
            </Link>
          </li>
        ))}
        <li className="snap-start shrink-0 w-[62vw] sm:w-[15rem]">
          <Link href={onglet.href} className="grid place-items-center h-full min-h-[18rem] rounded-[1.25rem_2.5rem_1.25rem_1.25rem] bg-nuit text-blanc p-6 text-center font-titre font-medium text-lg hover:brightness-110 transition">
            {textes.voirTout}
          </Link>
        </li>
      </ul>
    </div>
  )
}
