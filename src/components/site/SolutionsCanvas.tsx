'use client'

import Link from 'next/link'
import { useState } from 'react'

export type TuileSolution = {
  cle: string
  univers: 'plasturgie' | 'peinture' | 'finition'
  nom: string
  texte: string
  href: string
  image?: string
  logos: string[]
  sous: { nom: string; href: string }[]
  n: number
  produits: { nom: string; href: string; image?: string }[]
}

type Props = {
  destinations: { id: 'interieur' | 'exterieur'; nom: string; href: string; tuiles: TuileSolution[] }[]
  metiers: { id: 'plasturgie' | 'peinture' | 'finition'; nom: string }[]
  textes: { tous: string; produits: string; voir: string; toutes: string }
}

const COULEUR = { plasturgie: '#008cc8', peinture: '#f15e22', finition: '#a8782f' }

/** « Nos solutions » : intérieur ou extérieur, filtrées par métier, dans un cadre unique. */
export default function SolutionsCanvas({ destinations, metiers, textes }: Props) {
  const [dest, setDest] = useState(destinations[0].id)
  const [metier, setMetier] = useState<'tous' | 'plasturgie' | 'peinture' | 'finition'>('tous')
  const d = destinations.find((x) => x.id === dest) ?? destinations[0]
  const tuiles = d.tuiles.filter((t) => metier === 'tous' || t.univers === metier)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div role="tablist" aria-label={textes.toutes} className="inline-flex gap-1.5 p-1.5 rounded-full bg-sable">
          {destinations.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={x.id === dest} onClick={() => setDest(x.id)} className="pilule !shadow-none data-[x]:bg-transparent">
              {x.nom}
            </button>
          ))}
        </div>
        <span className="w-px h-6 bg-trait mx-2 max-sm:hidden" aria-hidden="true" />
        <div className="flex flex-wrap justify-center gap-1.5">
          {(['tous', ...metiers.map((m) => m.id)] as const).map((id) => {
            const m = metiers.find((x) => x.id === id)
            return (
              <button key={id} type="button" data-actif={metier === id} onClick={() => setMetier(id)} className="pilule !min-h-9 !text-sm">
                {m && <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: COULEUR[m.id] }} />}
                {m ? m.nom : textes.tous}
              </button>
            )
          })}
        </div>
      </div>

      <div className="cadre mt-8 p-3 sm:p-4">
        <ul key={`${dest}-${metier}`} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 animate-[fondu_420ms_ease_both]">
          {tuiles.map((t, i) => {
            // Rythme de la grille : deux grandes tuiles, puis des moyennes
            const large = i % 5 === 0 || i % 5 === 1
            return (
              <li key={t.cle} className={large ? 'lg:col-span-3' : 'lg:col-span-2'}>
                <Link href={t.href} className="group relative flex flex-col h-full min-h-[19rem] rounded-[1.25rem] overflow-hidden bg-papier isolate">
                  {t.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={t.image} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
                  ) : (
                    <span className="absolute inset-0 -z-10 bg-[linear-gradient(150deg,#efe9dc,#e3dccb)]">
                      <span className="absolute right-5 top-5 flex flex-col items-end gap-3 opacity-90">
                        {t.logos.slice(0, 3).map((l) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img key={l} src={l} alt="" loading="lazy" decoding="async" className="h-8 w-auto max-w-[9rem] object-contain" />
                        ))}
                      </span>
                    </span>
                  )}
                  {t.image && <span className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,18,21,0.05)_0%,rgba(15,18,21,0.1)_30%,rgba(15,18,21,0.86)_100%)]" />}
                  {/* Métier et nombre de produits : étiquette lisible sur n'importe quelle photo */}
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-blanc/92 text-encre pl-2.5 pr-3 py-1 text-[0.8125rem] font-medium shadow-[0_4px_14px_-6px_rgba(15,18,21,0.4)]">
                    <span aria-hidden="true" className="size-2 rounded-full" style={{ background: COULEUR[t.univers] }} />
                    {metiers.find((m) => m.id === t.univers)?.nom}
                    <span className="text-gris font-normal chiffres">
                      {t.n} {textes.produits}
                    </span>
                  </span>
                  <span className={`mt-auto p-5 sm:p-6 ${t.image ? 'text-blanc [text-shadow:0_1px_12px_rgba(15,18,21,0.35)]' : 'text-encre'}`}>
                    <span className="block font-titre font-medium text-[1.6rem] leading-tight tracking-[-0.02em]">{t.nom}</span>
                    <span className={`block text-[0.9375rem] mt-1.5 max-w-[42ch] ${t.image ? 'text-blanc/85' : 'text-gris'}`}>{t.texte}</span>
                    <span className="mt-4 flex flex-wrap gap-1.5">
                      {t.sous.slice(0, 4).map((s) => (
                        <span key={s.nom} className={`text-[0.8125rem] px-2.5 py-1 rounded-full [text-shadow:none] ${t.image ? 'bg-black/35 ring-1 ring-white/25' : 'bg-blanc/80'}`}>
                          {s.nom}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span aria-hidden="true" className="absolute top-4 right-4 grid place-items-center size-10 rounded-full bg-blanc text-encre opacity-0 scale-90 transition-[opacity,transform] duration-300 group-hover:opacity-100 group-hover:scale-100">
                    <svg viewBox="0 0 16 16" className="size-4">
                      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="flex justify-center pt-5 pb-2">
          <Link href={d.href} className="btn btn-trait">
            {textes.voir} {d.nom.toLowerCase()}
            <svg viewBox="0 0 16 16" className="fleche size-3.5" aria-hidden="true">
              <path d="M3 8h9M8.5 4 12.5 8l-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
