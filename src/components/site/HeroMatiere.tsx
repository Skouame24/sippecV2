'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import TitreRevele from '@/components/ui/TitreRevele'
import type { Focus } from './scene/SceneMatiere'

const SceneMatiere = dynamic(() => import('./scene/SceneMatiere'), { ssr: false })

type Metier = { id: 'plasturgie' | 'peinture' | 'finition'; nom: string; texte: string; href: string; n: number; nouveau?: boolean }

type Props = {
  titre: string
  intro: string
  metiers: Metier[]
  cta: { devis: string; devisHref: string; trouver: string; trouverHref: string }
  textes: { nouveau: string; produits: string; rechercher: string; placeholder: string; produitsHref: string }
}

const COULEUR = { plasturgie: '#1ba3dc', peinture: '#f15e22', finition: '#c4954a' }

/**
 * Hero de l'accueil : la nature morte 3D des produits SIPPEC, éclairée comme en studio
 * sur une scène sombre, dans un panneau arrondi posé sur la page.
 * Grand écran : la scène occupe tout le panneau, le texte à gauche, les métiers en barre basse.
 * Mobile : la scène se place sous le texte, jamais derrière.
 * La toile WebGL se charge après le premier affichage ; une image fixe la remplace
 * sur les connexions lentes, en économie de données ou quand les animations sont réduites.
 */
export default function HeroMatiere({ titre, intro, metiers, cta, textes }: Props) {
  const focus = useRef<Focus>(null)
  const [focusUi, setFocusUi] = useState<Focus>(null)
  const [mode, setMode] = useState<'attente' | 'webgl' | 'image'>('attente')
  const [pret, setPret] = useState(false)
  const [visible, setVisible] = useState(true)
  const [calme, setCalme] = useState(false)
  const [centre, setCentre] = useState(false)
  const zone = useRef<HTMLElement>(null)

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number }
    const lent = nav.connection?.saveData || /(^|-)2g|3g/.test(nav.connection?.effectiveType ?? '')
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setCalme(reduit)
    const gl = (() => {
      try {
        const c = document.createElement('canvas')
        return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
      } catch {
        return false
      }
    })()
    if (lent || !gl || (nav.deviceMemory !== undefined && nav.deviceMemory < 2)) {
      setMode('image')
      return
    }
    // Laisser passer le premier affichage avant de charger three.js
    let inactif = 0
    let minuteur: ReturnType<typeof setTimeout> | undefined
    if ('requestIdleCallback' in window) inactif = window.requestIdleCallback(() => setMode('webgl'), { timeout: 900 })
    else minuteur = setTimeout(() => setMode('webgl'), 300)
    return () => {
      if (inactif) window.cancelIdleCallback(inactif)
      if (minuteur) clearTimeout(minuteur)
    }
  }, [])

  // Cadrage centré quand la scène passe sous le texte (mobile et tablette)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023.98px)')
    const maj = () => setCentre(mq.matches)
    maj()
    mq.addEventListener('change', maj)
    return () => mq.removeEventListener('change', maj)
  }, [])

  // Pause du rendu quand le hero sort de l'écran
  useEffect(() => {
    const el = zone.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const viser = (f: Focus) => {
    focus.current = f
    setFocusUi(f)
  }

  return (
    <section ref={zone} className="px-2 sm:px-3 pt-1 pb-2 sm:pb-3" aria-labelledby="hero-titre">
      <div className="hero-scene relative isolate overflow-hidden rounded-[22px] sm:rounded-[30px] bg-nuit text-blanc flex flex-col lg:min-h-[calc(100svh-7.5rem)]">
        {/* Lumière de studio : halo sur le plateau, reflet orange au sol, grain */}
        <div aria-hidden="true" className="absolute inset-0 -z-20 hero-lumiere" />

        <div className="conteneur relative pt-[clamp(2.25rem,8vh,6rem)]">
          <div className="max-w-[40rem]">
            <TitreRevele
              as="h1"
              id="hero-titre"
              immediat
              delai={120}
              texte={titre}
              className="h-affiche !text-blanc text-[clamp(2.55rem,5.3vw,5.5rem)] m-0"
            />
            <p className="mt-6 mb-0 max-w-[36ch] text-[clamp(1.0625rem,1.2vw,1.25rem)] leading-[1.55] text-blanc/70 [text-wrap:pretty] animate-[mega-item_900ms_var(--ease-expo)_520ms_both]">
              {intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3 animate-[mega-item_900ms_var(--ease-expo)_640ms_both]">
              <Link href={cta.devisHref} className="btn btn-orange">
                {cta.devis}
              </Link>
              <Link href={cta.trouverHref} className="btn btn-sur-nuit">
                {cta.trouver}
                <svg viewBox="0 0 16 16" className="fleche size-3.5" aria-hidden="true">
                  <path d="M3 8h9M8.5 4 12.5 8l-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Scène 3D : sous le texte sur mobile, plein panneau derrière le texte sur grand écran */}
        <div
          aria-hidden="true"
          className="relative h-[clamp(17rem,78vw,27rem)] mt-4 pointer-events-none lg:absolute lg:inset-0 lg:h-auto lg:mt-0 lg:-z-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/rendus/hero-matiere.webp"
            alt=""
            className={`absolute inset-0 size-full object-cover object-right transition-opacity duration-700 ${pret ? 'opacity-0' : 'opacity-100'} max-lg:hidden`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/rendus/hero-matiere-mobile.webp"
            alt=""
            className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${pret ? 'opacity-0' : 'opacity-100'} lg:hidden`}
          />
          {mode === 'webgl' && (
            <div className={`absolute inset-0 transition-opacity duration-1000 ${pret ? 'opacity-100' : 'opacity-0'}`}>
              <SceneMatiere focus={focus} actif={visible} calme={calme} centre={centre} onPret={() => setPret(true)} />
            </div>
          )}
        </div>

        {/* Les trois métiers : survoler oriente la caméra vers leurs produits */}
        <ul className="relative mt-auto m-0 p-0 list-none grid sm:grid-cols-3 border-t border-white/10 bg-nuit/55 backdrop-blur-md animate-[mega-item_900ms_var(--ease-expo)_820ms_both]">
          {metiers.map((m) => (
            <li key={m.id} className="border-white/10 max-sm:border-t max-sm:first:border-t-0 sm:border-l sm:first:border-l-0">
              <Link
                href={m.href}
                onMouseEnter={() => viser(m.id)}
                onMouseLeave={() => viser(null)}
                onFocus={() => viser(m.id)}
                onBlur={() => viser(null)}
                className={`group flex items-center justify-between gap-5 h-full px-[var(--gouttiere)] sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 transition-colors duration-300 hover:bg-white/[0.05] ${
                  focusUi === m.id ? 'bg-white/[0.05]' : ''
                }`}
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-2.5 font-titre font-medium text-lg leading-tight">
                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ background: COULEUR[m.id] }} />
                    {m.nom}
                    {m.nouveau && <span className="text-[0.6875rem] px-1.5 py-1 leading-none rounded-full bg-orange/20 text-[#ffa27c]">{textes.nouveau}</span>}
                  </span>
                  <span className="max-sm:hidden block text-sm text-blanc/55 mt-1.5 leading-snug">{m.texte}</span>
                </span>
                <span className="shrink-0 inline-flex items-center gap-1.5 text-sm text-blanc/80 whitespace-nowrap">
                  <span className="chiffres font-medium text-blanc">{m.n}</span> {textes.produits}
                  <svg viewBox="0 0 16 16" className="size-3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    <path d="M3 8h9M8.5 4 12.5 8l-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
