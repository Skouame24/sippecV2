'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Locale } from '@/i18n/config'

/** Lien vers la même page dans l'autre langue */
export default function ChangerLangue({ lang, court, label, clair }: { lang: Locale; court: string; label: string; clair?: boolean }) {
  const pathname = usePathname() ?? `/${lang}`
  const autre: Locale = lang === 'fr' ? 'en' : 'fr'
  const cible = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${autre}`)

  return (
    <Link
      href={cible}
      hrefLang={autre}
      aria-label={label}
      className={`inline-grid place-items-center min-w-9 h-7 px-2 rounded-[3px] font-titre font-semibold text-[15px] leading-none ${
        clair ? 'text-platre shadow-[inset_0_0_0_1.5px_rgb(237_239_236/0.6)] hover:bg-platre hover:text-encre' : 'text-encre shadow-[inset_0_0_0_1.5px_var(--color-encre)] hover:bg-encre hover:text-platre'
      }`}
    >
      {court}
    </Link>
  )
}
