import Link from 'next/link'
import type { CarteTrouver } from './Trouver'

/** Carte produit : visuel, famille, nom, résumé, liens vers la page et la fiche PDF */
export default function CarteProduit({ p, voir, fiche, resume = true }: { p: CarteTrouver; voir: string; fiche: string; resume?: boolean }) {
  return (
    <article className="carte-produit group relative rounded-[1.25rem] bg-blanc p-2.5 sm:p-3 flex flex-col h-full shadow-[0_0_0_1px_rgba(22,24,27,0.06)]">
      <div className="rounded-[0.9rem] bg-papier aspect-[4/3] overflow-hidden">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt="" loading="lazy" decoding="async" className="size-full object-contain p-3 sm:p-4 mix-blend-multiply" />
        ) : (
          <span className="grid place-items-center size-full text-gris text-sm px-4 text-center">{p.famille}</span>
        )}
      </div>
      <div className="px-1.5 sm:px-2 pt-3 sm:pt-4 pb-1.5 sm:pb-2 flex flex-col flex-1">
        {p.famille && <p className="m-0 text-xs sm:text-[0.8125rem] text-gris">{p.famille}</p>}
        <h3 className="h-bloc text-[0.9375rem] sm:text-[1.0625rem] mt-1 mb-0">
          <Link href={p.href} className="after:absolute after:inset-0 after:rounded-[1.25rem]">
            <span className="trace">{p.nom}</span>
          </Link>
        </h3>
        {resume && <p className="max-sm:hidden m-0 mt-2 text-sm text-gris leading-snug line-clamp-3">{p.resume}</p>}
        <div className="mt-auto pt-3 sm:pt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] sm:text-sm">
          <span className="max-sm:hidden font-medium inline-flex items-center gap-1.5">
            {voir}
            <svg viewBox="0 0 16 16" className="size-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
              <path d="M3 8h9M8.5 4 12.5 8l-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          {p.fiche && (
            <a href={p.fiche} download className="lien relative z-10">
              {fiche}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
