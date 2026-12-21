'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Locale } from '@/i18n/config'
import ChangerLangue from './ChangerLangue'
import IconeService from './IconeService'
import RechercheGlobale from './RechercheGlobale'
import { IconeReseau } from '@/components/da/Reseaux'
import { COULEUR_UNIVERS } from '@/components/da/couleurs'

export type LienMenu = { nom: string; href: string; n?: number }
export type CategorieMenu = LienMenu & { sous: LienMenu[] }
export type LienService = { id: string; nom: string; texte: string; href: string }
export type MenuMetier = {
  id: string
  nom: string
  resume: string
  nouveau: boolean
  href: string
  total: number
  interieur: CategorieMenu[]
  exterieur: CategorieMenu[]
  vedette?: { nom: string; famille: string; href: string; image?: string }
  outils: LienService[]
}
export type MenuSolutions = { id: string; nom: string; href: string; image: string; groupes: { nom: string; liens: LienMenu[] }[] }[]
export type TextesNav = Record<
  | 'groupe' | 'commercial' | 'carrieres' | 'actualites' | 'documents' | 'contact' | 'solutions' | 'services' | 'interieur'
  | 'exterieur' | 'toutLeMetier' | 'produits' | 'nouveau' | 'outils' | 'trouver' | 'trouverTexte' | 'rechercher'
  | 'placeholder' | 'fermer' | 'menu' | 'devis' | 'vedette' | 'accueil' | 'principale' | 'suivre' | 'appeler',
  string
>

type Props = {
  lang: Locale
  t: TextesNav
  metiers: MenuMetier[]
  solutions: MenuSolutions
  services: LienService[]
  telephone: string
  reseaux: { nom: string; url: string }[]
  langue: { court: string; label: string }
  liens: Record<'accueil' | 'groupe' | 'commercial' | 'carrieres' | 'actualites' | 'documents' | 'contact' | 'devis' | 'produits' | 'trouver', string>
}

export default function NavPrincipale({ lang, t, metiers, solutions, services, telephone, reseaux, langue, liens }: Props) {
  const [ouvert, setOuvert] = useState<string | null>(null)
  const [tiroir, setTiroir] = useState(false)
  const [cache, setCache] = useState(false)
  const pathname = usePathname()
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null)
  const entete = useRef<HTMLElement>(null)

  const fermer = useCallback(() => setOuvert(null), [])
  // La recherche s'ouvre par-dessus tout : on range d'abord les panneaux et le tiroir
  const avantRecherche = useCallback(() => {
    setOuvert(null)
    setTiroir(false)
  }, [])

  useEffect(() => {
    setOuvert(null)
    setTiroir(false)
  }, [pathname])

  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOuvert(null)
        setTiroir(false)
      }
    }
    const clic = (e: MouseEvent) => {
      if (entete.current && !entete.current.contains(e.target as Node)) setOuvert(null)
    }
    document.addEventListener('keydown', touche)
    document.addEventListener('mousedown', clic)
    return () => {
      document.removeEventListener('keydown', touche)
      document.removeEventListener('mousedown', clic)
    }
  }, [])

  // L'en-tête se retire quand on descend, revient quand on remonte
  useEffect(() => {
    let dernier = window.scrollY
    let rafId = 0
    const surDefilement = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY
        if (Math.abs(y - dernier) > 6) {
          setCache(y > dernier && y > 320)
          dernier = y
        }
      })
    }
    window.addEventListener('scroll', surDefilement, { passive: true })
    return () => window.removeEventListener('scroll', surDefilement)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = tiroir ? 'hidden' : ''
    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis
    if (tiroir) lenis?.stop()
    else lenis?.start()
  }, [tiroir])

  const survol = (id: string | null) => {
    if (minuterie.current) clearTimeout(minuterie.current)
    minuterie.current = setTimeout(() => setOuvert(id), id ? 90 : 180)
  }

  const items: { id: string; nom: string; nouveau?: boolean }[] = [
    ...metiers.map((m) => ({ id: m.id, nom: m.nom, nouveau: m.nouveau })),
    { id: 'solutions', nom: t.solutions },
    { id: 'services', nom: t.services },
  ]
  const metierOuvert = metiers.find((m) => m.id === ouvert)
  const secondaires = [
    ['groupe', liens.groupe],
    ['commercial', liens.commercial],
    ['carrieres', liens.carrieres],
    ['actualites', liens.actualites],
    ['documents', liens.documents],
    ['contact', liens.contact],
  ] as const

  // Le tiroir mobile reste hors de l'en-tête : quand l'en-tête se cache en glissant, il deviendrait
  // le repère du tiroir fermé (rangé à droite de l'écran) et la page s'élargirait sur mobile.
  return (
    <>
      <header
        ref={entete}
        className={`sticky -top-9 z-50 transition-transform duration-500 ease-[var(--ease-tiroir)] ${cache && !ouvert && !tiroir ? '-translate-y-full' : ''}`}
        onMouseLeave={() => survol(null)}
      >
        <div className="hidden lg:block h-9 bg-platre text-[13.5px] second">
          <div className="conteneur h-full flex items-center justify-between">
            <nav aria-label={t.groupe}>
              <ul className="flex items-center gap-x-5 xl:gap-x-6 m-0 p-0 list-none">
                {secondaires.map(([k, href]) => (
                  <li key={k}>
                    <Link href={href} className="hover:text-encre whitespace-nowrap">
                      {t[k]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-5">
              <a href={`tel:${telephone.replace(/\s/g, '')}`} className="hover:text-encre whitespace-nowrap">
                {/* Sous 1280 px, le numéro seul : la barre tient sur une ligne */}
                <span className="hidden xl:inline">{t.appeler} </span>
                <span className="num text-encre text-[15px]">{telephone}</span>
              </a>
              <ul className="flex items-center gap-3 m-0 p-0 list-none" aria-label={t.suivre}>
                {reseaux.map((r) => (
                  <li key={r.nom}>
                    <a href={r.url} rel="noopener" target="_blank" className="block p-1 hover:text-encre" aria-label={r.nom}>
                      <IconeReseau nom={r.nom} />
                    </a>
                  </li>
                ))}
              </ul>
              <ChangerLangue lang={lang} court={langue.court} label={langue.label} />
            </div>
          </div>
        </div>

        <div className="relative bg-platre/96 backdrop-blur-md border-y border-[var(--trait-a)]">
          <div className="conteneur h-[68px] flex items-center gap-7">
            <Link href={liens.accueil} aria-label={t.accueil} className="shrink-0 flex items-center min-h-11">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/marque/logo-sippec.svg" alt="" width={132} height={34} className="h-[34px] w-auto" />
            </Link>

            <nav aria-label={t.principale} className="hidden lg:block ml-auto">
              <ul className="flex items-center gap-6 m-0 p-0 list-none">
                {items.map((it) => (
                  <li key={it.id} onMouseEnter={() => survol(it.id)}>
                    <button
                      type="button"
                      aria-expanded={ouvert === it.id}
                      aria-controls={`panneau-${it.id}`}
                      onClick={() => setOuvert((o) => (o === it.id ? null : it.id))}
                      className="souligne inline-flex items-center gap-2 h-[68px] text-[15px] font-semibold"
                    >
                      {COULEUR_UNIVERS[it.id] && <span aria-hidden="true" className="size-[9px] rounded-[1px]" style={{ background: COULEUR_UNIVERS[it.id] }} />}
                      {it.nom}
                      {it.nouveau && <span className="text-[12px] font-semibold text-orange-fonce">{t.nouveau}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ml-auto lg:ml-0 flex items-center gap-2">
              <RechercheGlobale key={lang} lang={lang} catalogue={liens.produits} devis={liens.devis} avantOuverture={avantRecherche} />
              <Link href={liens.devis} className="btn btn-petit max-sm:hidden">
                {t.devis}
              </Link>
              <button
                type="button"
                className="lg:hidden grid place-items-center size-11 rounded-[4px] bg-encre text-platre"
                aria-expanded={tiroir}
                aria-controls="tiroir"
                aria-label={tiroir ? t.fermer : t.menu}
                onClick={() => setTiroir((v) => !v)}
              >
                <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
                  {tiroir ? <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.9" /> : <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.9" />}
                </svg>
              </button>
            </div>
          </div>

          {ouvert && (
            <div id={`panneau-${ouvert}`} onMouseEnter={() => survol(ouvert)} className="hidden lg:block absolute inset-x-0 top-full animate-[mega-in_240ms_var(--ease-rigide)_both]">
              <div className="bg-platre border-b border-[var(--trait-a)]">
                <div className="conteneur py-10">
                  {metierOuvert && <PanneauMetier m={metierOuvert} t={t} fermer={fermer} />}
                  {ouvert === 'solutions' && <PanneauSolutions solutions={solutions} t={t} trouver={liens.trouver} fermer={fermer} />}
                  {ouvert === 'services' && <PanneauServices services={services} fermer={fermer} />}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <div
        id="tiroir"
        data-lenis-prevent
        className={`lg:hidden fixed inset-0 top-0 z-40 bg-platre overflow-y-auto transition-[transform,visibility] duration-[420ms] ease-[var(--ease-tiroir)] ${
          tiroir ? 'translate-x-0 visible' : 'translate-x-full invisible'
        }`}
        aria-hidden={!tiroir}
      >
        <div className="conteneur pt-28 pb-10">
          <ul className="m-0 p-0 list-none border-y border-[var(--trait-a)] divide-y divide-[var(--trait-a)]">
            {metiers.map((m) => (
              <li key={m.id}>
                <details className="group">
                  <summary className="flex items-center justify-between py-4 cursor-pointer list-none font-titre font-bold text-[2.2rem] leading-none">
                    <span className="flex items-center gap-3">
                      <span aria-hidden="true" className="size-3 rounded-[1px]" style={{ background: COULEUR_UNIVERS[m.id] }} />
                      {m.nom}
                      {m.nouveau && <span className="font-texte text-[13px] font-semibold text-orange-fonce">{t.nouveau}</span>}
                    </span>
                    <span aria-hidden="true" className="second transition-transform group-open:rotate-45 text-3xl leading-none">+</span>
                  </summary>
                  <div className="pb-6 grid gap-5">
                    {(['interieur', 'exterieur'] as const).map((dest) => (
                      <div key={dest}>
                        <p className="text-[13.5px] second m-0">{t[dest]}</p>
                        <ul className="mt-2 grid gap-0.5 m-0 p-0 list-none">
                          {m[dest].map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="block py-1.5 font-titre font-semibold text-[1.35rem] leading-tight">
                                {c.nom}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href={m.href} className="btn btn-plein justify-self-start">
                      {t.toutLeMetier}, {m.total} {t.produits}
                    </Link>
                  </div>
                </details>
              </li>
            ))}
            <li>
              <details className="group">
                <summary className="flex items-center justify-between py-4 cursor-pointer list-none font-titre font-bold text-[2.2rem] leading-none">
                  {t.services}
                  <span aria-hidden="true" className="second transition-transform group-open:rotate-45 text-3xl leading-none">+</span>
                </summary>
                <ul className="pb-5 grid gap-1 m-0 p-0 list-none">
                  {services.map((s) => (
                    <li key={s.id}>
                      <Link href={s.href} className="flex items-center gap-3 py-2 text-[17px] font-medium">
                        <IconeService id={s.id} className="size-6 second" />
                        {s.nom}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1 m-0 p-0 list-none second">
            {secondaires.map(([k, href]) => (
              <li key={k}>
                <Link href={href} className="block py-2">
                  {t[k]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={liens.devis} className="btn flex-1">
              {t.devis}
            </Link>
            <ChangerLangue lang={lang} court={langue.court} label={langue.label} haut />
          </div>
          <a href={`tel:${telephone.replace(/\s/g, '')}`} className="mt-6 block second">
            {t.appeler} <span className="num text-encre text-[1.2rem]">{telephone}</span>
          </a>
        </div>
      </div>
    </>
  )
}

function PanneauMetier({ m, t, fermer }: { m: MenuMetier; t: TextesNav; fermer: () => void }) {
  return (
    <div className="grid grid-cols-12 gap-x-[var(--gouttiere)]">
      <div className="col-span-3 pr-6">
        <p className="m-0 flex items-center gap-3 font-titre font-bold text-[3.1rem] leading-[0.86]">
          <span aria-hidden="true" className="size-3.5 rounded-[1px] shrink-0" style={{ background: COULEUR_UNIVERS[m.id] }} />
          {m.nom}
        </p>
        <p className="mt-4 mb-0 second text-[15px] leading-relaxed max-w-[34ch]">{m.resume}</p>
        <Link href={m.href} onClick={fermer} className="btn btn-plein btn-petit mt-6">
          {t.toutLeMetier}, <span className="num text-[1.1rem]">{m.total}</span> {t.produits}
        </Link>
      </div>
      {(['interieur', 'exterieur'] as const).map((dest) => (
        <div key={dest} className="col-span-3 border-l border-[var(--trait-a)] pl-6">
          <p className="m-0 text-[13.5px] second">{t[dest]}</p>
          <ul className="mt-3 grid gap-4 m-0 p-0 list-none">
            {m[dest].map((c) => (
              <li key={c.href}>
                <Link href={c.href} onClick={fermer} className="group inline-flex items-baseline gap-2 font-titre font-semibold text-[1.3rem] leading-none">
                  <span className="trace">{c.nom}</span>
                  <span className="text-[1rem] second">{c.n}</span>
                </Link>
                <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 m-0 p-0 list-none">
                  {c.sous.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} onClick={fermer} className="text-[14px] second hover:text-encre">
                        {s.nom}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="col-span-3 border-l border-[var(--trait-a)] pl-6 grid gap-4 content-start">
        {m.vedette && (
          <Link href={m.vedette.href} onClick={fermer} className="group block bg-blanc rounded-[2px] p-4 hover:shadow-[inset_0_0_0_1.5px_var(--color-encre)]">
            <span className="block text-[13px] second">{t.vedette}</span>
            <span className="block font-titre font-semibold text-[1.35rem] leading-none mt-1">{m.vedette.nom}</span>
            {m.vedette.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={m.vedette.image} alt="" className="mt-3 h-28 w-full object-contain" />
            )}
          </Link>
        )}
        <div>
          <p className="m-0 text-[13.5px] second">{t.outils}</p>
          <ul className="mt-2 grid m-0 p-0 list-none">
            {m.outils.map((o) => (
              <li key={o.id} className="border-t border-[var(--trait-a)] last:border-b">
                <Link href={o.href} onClick={fermer} className="flex items-center gap-3 py-2.5 text-[15px] font-medium hover:bg-blanc hover:pl-2 transition-[padding,background-color] duration-300">
                  <IconeService id={o.id} className="size-5 shrink-0" />
                  {o.nom}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function PanneauSolutions({ solutions, t, trouver, fermer }: { solutions: MenuSolutions; t: TextesNav; trouver: string; fermer: () => void }) {
  return (
    <div className="grid grid-cols-12 gap-x-[var(--gouttiere)]">
      {solutions.map((d) => (
        <div key={d.id} className="col-span-5 grid grid-cols-[10rem_1fr] gap-6">
          <Link href={d.href} onClick={fermer} className="group block">
            <span className="block aspect-[3/4] overflow-hidden rounded-[2px] bg-voile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.image} alt="" className="size-full object-cover" />
            </span>
            <span className="block mt-2 font-titre font-semibold text-[1.3rem] leading-none">
              <span className="trace">{d.nom}</span>
            </span>
          </Link>
          <div className="grid gap-4 content-start">
            {d.groupes.map((g) => (
              <div key={g.nom}>
                <p className="m-0 text-[13.5px] second">{g.nom}</p>
                <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 m-0 p-0 list-none">
                  {g.liens.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={fermer} className="group text-[15px] font-medium">
                        <span className="trace">{l.nom}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
      <Link href={trouver} onClick={fermer} className="col-span-2 rounded-[2px] bg-encre text-platre p-5 flex flex-col justify-between min-h-56 hover:bg-[#34373b]">
        <IconeService id="trouver" className="size-8" />
        <span>
          <span className="block font-titre font-semibold text-[1.5rem] leading-none">{t.trouver}</span>
          <span className="block text-[14px] text-platre/75 mt-2">{t.trouverTexte}</span>
        </span>
      </Link>
    </div>
  )
}

function PanneauServices({ services, fermer }: { services: LienService[]; fermer: () => void }) {
  return (
    <ul className="grid grid-cols-2 gap-x-[var(--gouttiere)] m-0 p-0 list-none">
      {services.map((s) => (
        <li key={s.id} className="border-t border-[var(--trait-a)]">
          <Link href={s.href} onClick={fermer} className="flex gap-4 py-4 px-2 hover:bg-blanc transition-colors">
            <IconeService id={s.id} className="size-6 shrink-0 mt-0.5" />
            <span>
              <span className="block font-titre font-semibold text-[1.35rem] leading-none">{s.nom}</span>
              <span className="block text-[14px] second mt-1.5 leading-snug">{s.texte}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
