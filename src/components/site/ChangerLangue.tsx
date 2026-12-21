'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import type { Locale } from '@/i18n/config'

const LANGUES: { code: Locale; nom: string }[] = [
  { code: 'en', nom: 'English' },
  { code: 'fr', nom: 'Français' },
]

/**
  Choix de la langue : un bouton « FR ▾ » (la langue courante) qui ouvre un petit menu blanc
  « English / Français ». Chaque entrée mène à la même page dans l'autre langue, filtres et ancre compris.
  Fermeture au clic dehors, à Échap (le focus revient au bouton) et au changement de page.
  « court » et « label » sont gardés pour compatibilité avec les en-têtes qui l'appellent.
*/
/** haut : le menu s'ouvre au-dessus du bouton (bas du tiroir mobile, où le bouton de discussion le cacherait) */
export default function ChangerLangue({ lang, clair, haut }: { lang: Locale; court?: string; label?: string; clair?: boolean; haut?: boolean }) {
  const pathname = usePathname() ?? `/${lang}`
  const router = useRouter()
  const [ouvert, setOuvert] = useState(false)
  const racine = useRef<HTMLDivElement>(null)
  const bouton = useRef<HTMLButtonElement>(null)
  const id = useId()
  const cible = (l: Locale) => pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${l}`)

  // Fermer au changement de page
  const [page, setPage] = useState(pathname)
  if (page !== pathname) {
    setPage(pathname)
    setOuvert(false)
  }

  useEffect(() => {
    if (!ouvert) return
    const dehors = (e: PointerEvent) => {
      if (!racine.current?.contains(e.target as Node)) setOuvert(false)
    }
    const touche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOuvert(false)
        bouton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dehors)
    document.addEventListener('keydown', touche)
    // Le focus va sur la première langue pour enchaîner au clavier
    racine.current?.querySelector<HTMLElement>('[role="menu"] a')?.focus()
    return () => {
      document.removeEventListener('pointerdown', dehors)
      document.removeEventListener('keydown', touche)
    }
  }, [ouvert])

  // Flèches haut et bas entre les deux langues
  const naviguer = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const liens = [...e.currentTarget.querySelectorAll<HTMLElement>('a')]
    const k = liens.indexOf(document.activeElement as HTMLElement)
    liens[(k + (e.key === 'ArrowDown' ? 1 : liens.length - 1)) % liens.length]?.focus()
  }

  return (
    <div ref={racine} className="relative">
      <button
        ref={bouton}
        type="button"
        aria-haspopup="menu"
        aria-expanded={ouvert}
        aria-controls={id}
        aria-label={lang === 'fr' ? 'Langue : français. Changer de langue' : 'Language: English. Change language'}
        onClick={() => setOuvert((o) => !o)}
        className={`inline-flex items-center gap-1.5 min-w-11 h-11 px-2.5 rounded-full font-medium text-[14px] leading-none tracking-[0.02em] transition-colors ${
          clair ? 'text-white hover:bg-white/15' : 'text-encre hover:bg-nuage'
        }`}
      >
        {lang.toUpperCase()}
        <svg
          viewBox="0 0 10 6"
          width="10"
          height="6"
          aria-hidden="true"
          className={`transition-transform duration-200 ease-[var(--ease-rigide)] ${ouvert ? 'rotate-180' : ''}`}
        >
          <path d="M0 0h10L5 6z" fill="currentColor" />
        </svg>
      </button>
      {ouvert && (
        <ul
          id={id}
          role="menu"
          aria-label={lang === 'fr' ? 'Langue' : 'Language'}
          onKeyDown={naviguer}
          className={`langues absolute right-0 z-50 ${haut ? 'bottom-[calc(100%+6px)] origin-bottom-right' : 'top-[calc(100%+6px)]'} m-0 min-w-[168px] list-none rounded-[14px] bg-white p-1.5 shadow-[0_18px_40px_-18px_rgb(14_26_43/0.35),0_0_0_1px_rgb(14_26_43/0.06)]`}
        >
          {LANGUES.map((l) => (
            <li key={l.code} role="none">
              <Link
                role="menuitem"
                href={cible(l.code)}
                hrefLang={l.code}
                lang={l.code}
                aria-current={l.code === lang ? 'true' : undefined}
                // La requête et l'ancre suivent le changement de langue (devis pré-rempli, filtres du catalogue)
                onClick={(e) => {
                  setOuvert(false)
                  if (l.code === lang) {
                    e.preventDefault()
                    return
                  }
                  const { search, hash } = window.location
                  if (!(search || hash) || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                  e.preventDefault()
                  router.push(cible(l.code) + search + hash)
                }}
                className={`flex items-center justify-between gap-4 min-h-11 rounded-[9px] px-3.5 text-[16px] text-encre transition-colors hover:bg-nuage focus-visible:bg-nuage focus-visible:outline-none ${
                  l.code === lang ? 'font-semibold' : ''
                }`}
              >
                {l.nom}
                {l.code === lang && (
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="text-orange-fonce">
                    <path d="m3 8.5 3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
