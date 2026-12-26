'use client'

/*
  En-tête de la vitrine, sur une seule ligne (demande de SIPPEC du 26/12/2026).
  Logo, les trois métiers (un clic mène à la page, la flèche ouvre le panneau des familles), un trait,
  Le groupe, Services, Contact, Où acheter ; à droite la recherche, la langue et « Demander un devis ».
  La réclamation est dans Services et dans le pied de page.
  Survol pour la souris, clic pour le toucher et le clavier ; Échap ou un clic dehors referment.
*/
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Locale } from '@/i18n/config'
import ChangerLangue from '@/components/site/ChangerLangue'
import RechercheGlobale from '@/components/site/RechercheGlobale'
import { Chevron, Croix, Fleche, Menu } from './Icones'

export type UniversNav = {
  id: string
  libelle: string
  accroche: string
  href: string
  voir: string
  image: string
  couleur: string
  familles: { nom: string; href: string; n: number }[]
  /** Marques connues du métier, citées dans le panneau Activités */
  marques: string[]
}
export type LienNav = { nom: string; texte: string; href: string }

type Props = {
  lang: Locale
  univers: UniversNav[]
  services: LienNav[]
  liens: { accueil: string; groupe: string; contact: string; devis: string; produits: string; ouAcheter: string }
  textes: { ouAcheter: string; groupe: string; services: string; contact: string; devis: string; menu: string; fermer: string; accueil: string; accueilNav: string; principale: string; servicesIntro: string; tout: string; sousMenu: string }
  langue: { court: string; label: string }
}

/** Trait orange sous le lien de la page en cours : nommé, il glisse d'un lien à l'autre quand on change de page */
function Trait() {
  return <span className="v-trait" aria-hidden="true" style={{ viewTransitionName: 'nav-trait' }} />
}

export default function NavVitrine({ lang, univers, services, liens, textes, langue }: Props) {
  const [ouvert, setOuvert] = useState<string | null>(null)
  const [tiroir, setTiroir] = useState(false)
  const [cache, setCache] = useState(false)
  const [ombre, setOmbre] = useState(false)
  const pathname = usePathname()
  const entete = useRef<HTMLElement>(null)
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null)

  const fermerTout = useCallback(() => {
    setOuvert(null)
    setTiroir(false)
  }, [])

  // Changement de page : on range le menu et le tiroir (réglé pendant le rendu, sans effet)
  const [page, setPage] = useState(pathname)
  if (page !== pathname) {
    setPage(pathname)
    setOuvert(null)
    setTiroir(false)
  }

  useEffect(() => {
    const touche = (e: KeyboardEvent) => e.key === 'Escape' && fermerTout()
    const clic = (e: MouseEvent) => {
      if (entete.current && !entete.current.contains(e.target as Node)) setOuvert(null)
    }
    document.addEventListener('keydown', touche)
    document.addEventListener('mousedown', clic)
    return () => {
      document.removeEventListener('keydown', touche)
      document.removeEventListener('mousedown', clic)
    }
  }, [fermerTout])

  // L'en-tête se retire quand on descend, revient quand on remonte
  useEffect(() => {
    let dernier = window.scrollY
    let raf = 0
    const surDefilement = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        setOmbre(y > 8)
        if (Math.abs(y - dernier) > 6) {
          setCache(y > dernier && y > 400)
          dernier = y
        }
      })
    }
    surDefilement()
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
    minuterie.current = setTimeout(() => setOuvert(id), id ? 80 : 200)
  }
  const actif = (href: string) => pathname === href || pathname?.startsWith(href + '/')

  const metierOuvert = univers.find((u) => u.id === ouvert)

  return (
    <header
      ref={entete}
      className="v-entete"
      // Nommé pour les changements de page : l'en-tête reste immobile pendant le fondu
      style={{ viewTransitionName: 'entete' }}
      data-cache={cache && !ouvert && !tiroir ? '1' : '0'}
      data-ombre={ombre || ouvert || tiroir ? '1' : '0'}
      onMouseLeave={() => survol(null)}
    >
      <div className="v-conteneur barre">
        <Link href={liens.accueil} aria-label={textes.accueil} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marque/logo-sippec.svg" alt="" width={132} height={34} className="logo h-[36px] w-auto" />
        </Link>

        {/* Une seule ligne : les trois métiers, un trait, puis l'entreprise et les services */}
        <nav aria-label={textes.principale} className="v-nav-zone max-[1279px]:hidden">
          <ul className="v-nav">
            {univers.map((u) => (
              <li key={u.id} className="v-nav-metier" data-ouvert={ouvert === u.id ? 'true' : undefined} onMouseEnter={() => survol(u.id)}>
                <Link href={u.href} aria-current={actif(u.href) ? 'page' : undefined}>
                  {u.libelle}
                  {actif(u.href) && <Trait />}
                </Link>
                <button
                  type="button"
                  className="v-nav-fleche"
                  aria-expanded={ouvert === u.id}
                  aria-controls="v-menu"
                  aria-label={`${textes.sousMenu} ${u.libelle}`}
                  onClick={() => setOuvert((o) => (o === u.id ? null : u.id))}
                >
                  <Chevron className="chev" />
                </button>
              </li>
            ))}
            <li className="v-nav-sep" aria-hidden="true" />
            <li className="v-nav-sec" onMouseEnter={() => survol(null)}>
              <Link href={liens.groupe} aria-current={actif(liens.groupe) ? 'page' : undefined}>
                {textes.groupe}
                {actif(liens.groupe) && <Trait />}
              </Link>
            </li>
            <li className="v-nav-sec" onMouseEnter={() => survol('services')}>
              <button type="button" aria-expanded={ouvert === 'services'} aria-controls="v-menu" onClick={() => setOuvert((o) => (o === 'services' ? null : 'services'))}>
                {textes.services}
                <Chevron className="chev" />
              </button>
            </li>
            <li className="v-nav-sec" onMouseEnter={() => survol(null)}>
              <Link href={liens.contact} aria-current={actif(liens.contact) ? 'page' : undefined}>
                {textes.contact}
                {actif(liens.contact) && <Trait />}
              </Link>
            </li>
            <li className="v-nav-acheter" onMouseEnter={() => survol(null)}>
              <Link href={liens.ouAcheter} aria-current={actif(liens.ouAcheter) ? 'page' : undefined}>
                {textes.ouAcheter}
                {actif(liens.ouAcheter) && <Trait />}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="outils-entete ml-auto flex items-center gap-1.5" onMouseEnter={() => survol(null)}>
          <RechercheGlobale key={lang} lang={lang} catalogue={liens.produits} devis={liens.devis} avantOuverture={fermerTout} />
          <span className="max-sm:hidden">
            <ChangerLangue lang={lang} court={langue.court} label={langue.label} />
          </span>
          {/* Sur téléphone, le devis reste dans l'en-tête, en version courte */}
          <Link href={liens.devis} className="btn btn-petit btn-orange v-devis ml-2 max-sm:ml-0.5 max-sm:px-3.5" aria-label={textes.devis}>
            <span className="max-sm:hidden">{textes.devis}</span>
            <span className="sm:hidden" aria-hidden="true">{lang === 'fr' ? 'Devis' : 'Quote'}</span>
          </Link>
          <button
            type="button"
            className="burger min-[1280px]:hidden grid place-items-center size-11 rounded-full hover:bg-nuage"
            aria-expanded={tiroir}
            aria-controls="v-tiroir"
            aria-label={tiroir ? textes.fermer : textes.menu}
            onClick={() => setTiroir((t) => !t)}
          >
            {tiroir ? <Croix className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Panneau d'un univers ou des services */}
      {ouvert && (
        <div id="v-menu" className="v-menu max-[1279px]:hidden" data-lenis-prevent="" onMouseEnter={() => survol(ouvert)}>
          {metierOuvert ? (
            <div className="v-conteneur colonnes">
              <div>
                <p className="v-sur" data-u={metierOuvert.id}>
                  {metierOuvert.libelle}
                </p>
                <h3>
                  <Link href={metierOuvert.href}>{metierOuvert.accroche}</Link>
                </h3>
                {metierOuvert.marques.length > 0 && <p className="marques">{metierOuvert.marques.join(' · ')}</p>}
                <Link href={metierOuvert.href} className="v-lien mt-5">
                  {metierOuvert.voir}
                  <span className="fl">
                    <Fleche />
                  </span>
                </Link>
              </div>
              <ul className="familles">
                {metierOuvert.familles.map((f) => (
                  <li key={f.nom}>
                    <Link href={f.href}>
                      {f.nom}
                      <small>{f.n}</small>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={metierOuvert.href} className="vedette" tabIndex={-1} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={metierOuvert.image} alt="" loading="lazy" />
                <span>{metierOuvert.voir}</span>
              </Link>
            </div>
          ) : (
            <div className="v-conteneur colonnes" style={{ gridTemplateColumns: '1fr 2fr' }}>
              <div>
                <p className="v-sur">{textes.services}</p>
                <h3>{textes.servicesIntro}</h3>
              </div>
              <ul className="outils" style={{ gridTemplateColumns: '1fr 1fr' }}>
                {services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href}>
                      <b>{s.nom}</b>
                      <span>{s.texte}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Tiroir mobile */}
      {tiroir && (
        <div id="v-tiroir" className="fixed inset-x-0 top-[96px] bottom-0 z-40 overflow-y-auto bg-white rounded-t-[24px] shadow-[0_-10px_30px_-20px_rgb(14_26_43/0.3)] v-fondu" data-lenis-prevent>
          <nav aria-label={textes.principale} className="v-conteneur pt-4 pb-12">
            <ul className="m-0 p-0 list-none">
              {univers.map((u) => (
                <li key={u.id} className="border-b border-trait">
                  <details className="group/d">
                    <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none text-[1.4rem] tracking-[-0.02em]">
                      <span className="flex items-center gap-3">
                        {u.libelle}
                      </span>
                      <Chevron className="size-4 transition-transform group-open/d:rotate-180" />
                    </summary>
                    <ul className="m-0 p-0 pb-5 list-none grid gap-1">
                      <li>
                        <Link href={u.href} className="flex py-2.5 font-medium text-bleu">
                          {u.voir}
                        </Link>
                      </li>
                      {u.familles.map((f) => (
                        <li key={f.nom}>
                          <Link href={f.href} className="flex justify-between py-2.5 text-anthracite">
                            {f.nom}
                            <small>{f.n}</small>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
              <li className="border-b border-trait">
                <Link href={liens.groupe} className="flex py-5 text-[1.4rem] tracking-[-0.02em]">
                  {textes.groupe}
                </Link>
              </li>
              <li className="border-b border-trait">
                <Link href={liens.ouAcheter} className="flex py-5 text-[1.4rem] tracking-[-0.02em]">
                  {textes.ouAcheter}
                </Link>
              </li>
              <li className="border-b border-trait">
                <details className="group/d">
                  <summary className="flex items-center justify-between py-5 cursor-pointer list-none text-[1.4rem] tracking-[-0.02em]">
                    {textes.services}
                    <Chevron className="size-4 transition-transform group-open/d:rotate-180" />
                  </summary>
                  <ul className="m-0 p-0 pb-5 list-none grid gap-1">
                    {services.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="flex py-2.5 text-anthracite">
                          {s.nom}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
              <li className="border-b border-trait">
                <Link href={liens.contact} className="flex py-5 text-[1.4rem] tracking-[-0.02em]">
                  {textes.contact}
                </Link>
              </li>
            </ul>
            <div className="mt-8 flex items-center gap-3">
              <Link href={liens.devis} className="btn flex-1">
                {textes.devis}
              </Link>
              <ChangerLangue lang={lang} court={langue.court} label={langue.label} haut />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
