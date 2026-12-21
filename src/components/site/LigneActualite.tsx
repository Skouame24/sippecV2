import Link from 'next/link'
import { chemin, tr, type Locale } from '@/i18n/config'
import type { Actualite } from '@/content/actualites'
import { dateLongue } from '@/lib/dates'

/** Une actualité en ligne d'index : date, titre, thème, vignette. Liste des actualités et « À lire aussi ». */
export default function LigneActualite({ a, lang }: { a: Actualite; lang: Locale }) {
  const date = dateLongue(a, lang)
  return (
    <li className="border-b border-trait" data-revele="">
      <Link
        href={chemin(lang, `/actualites/${a.slug}`)}
        className="group grid grid-cols-[minmax(0,1fr)_96px] sm:grid-cols-[9.5rem_minmax(0,1fr)_168px] gap-x-[var(--gouttiere)] py-6 items-start transition-[padding,background-color] duration-300 ease-[var(--ease-rigide)] hover:bg-blanc hover:px-3"
      >
        <span className="max-sm:col-start-1 max-sm:row-start-1 text-[14px] second sm:pt-1.5">{date ? <time dateTime={a.date}>{date}</time> : tr(a.theme, lang)}</span>
        <span className="min-w-0 max-sm:col-start-1 max-sm:row-start-2 max-sm:mt-1.5">
          <span className="block font-titre font-semibold text-[clamp(1.35rem,1.8vw,1.7rem)] leading-[1.02] text-balance">{tr(a.titre, lang)}</span>
          {date && <span className="block mt-2 text-[14px] second">{tr(a.theme, lang)}</span>}
        </span>
        <span className="relative block aspect-[4/3] overflow-hidden rounded-[2px] bg-voile max-sm:col-start-2 max-sm:row-start-1 max-sm:row-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </span>
      </Link>
    </li>
  )
}
