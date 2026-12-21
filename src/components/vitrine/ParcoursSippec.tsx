'use client'

import Link from 'next/link'
import { useEffect, useRef, type ReactNode } from 'react'
import { Fleche } from './Icones'

/*
  « Travailler avec SIPPEC » raconté comme un parcours : vous appelez, vous choisissez,
  nous livrons, nous formons, nous suivons.
  Sur grand écran la section s'épingle : le défilement vertical fait glisser les cinq étapes
  à l'horizontale, et un camion SIPPEC avance sur la route qui les relie.
  Sur mobile, les étapes s'empilent et la route descend le long de la liste.
  Le défilement pilote tout : rien ne bouge seul, rien n'est rendu à nouveau (variables CSS).
*/

export type EtapeParcours = {
  id: string
  geste: string
  accroche: string
  texte: string
  lien: string
  href: string
  image: string
  plan?: boolean
  valeur: string
  legende: string
}

export default function ParcoursSippec({ etapes, entete }: { etapes: EtapeParcours[]; entete: ReactNode }) {
  const racine = useRef<HTMLDivElement>(null)
  const epingle = useRef<HTMLDivElement>(null)
  const piste = useRef<HTMLOListElement>(null)
  const cartes = useRef<(HTMLLIElement | null)[]>([])
  const jalons = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const el = racine.current
    const pin = epingle.current
    const track = piste.current
    if (!el || !pin || !track) return
    const large = window.matchMedia('(min-width: 1024px)')
    let distance = 0
    let raf = 0
    let dernier = -1

    const mesurer = () => {
      if (large.matches) {
        distance = Math.max(0, track.scrollWidth - pin.clientWidth)
        el.style.height = `${pin.offsetHeight + distance}px`
      } else {
        distance = 0
        el.style.height = ''
      }
      calculer()
    }

    const calculer = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      let p: number
      if (large.matches) {
        const course = el.offsetHeight - pin.offsetHeight
        p = course > 0 ? -r.top / course : 0
      } else {
        p = (vh * 0.62 - r.top) / r.height
      }
      p = Math.min(1, Math.max(0, p))
      el.style.setProperty('--p', p.toFixed(4))
      el.style.setProperty('--dx', `${(-p * distance).toFixed(1)}px`)
      const n = etapes.length
      const actif = Math.min(n - 1, Math.round(p * (n - 1) + (large.matches ? 0 : 0.15)))
      if (actif !== dernier) {
        dernier = actif
        cartes.current.forEach((c, i) => c && (c.dataset.etat = i < actif ? 'passe' : i === actif ? 'actif' : 'avenir'))
        jalons.current.forEach((j, i) => j && (j.dataset.etat = i <= actif ? 'atteint' : 'avenir'))
      }
    }

    const surDefilement = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(calculer)
    }

    mesurer()
    window.addEventListener('scroll', surDefilement, { passive: true })
    window.addEventListener('resize', mesurer)
    large.addEventListener('change', mesurer)
    const ro = new ResizeObserver(mesurer)
    ro.observe(track)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', surDefilement)
      window.removeEventListener('resize', mesurer)
      large.removeEventListener('change', mesurer)
      ro.disconnect()
    }
  }, [etapes.length])

  return (
    <div ref={racine} className="v-parcours" style={{ ['--n' as string]: etapes.length }}>
      <div ref={epingle} className="epingle">
        <div className="v-conteneur entete-parcours">{entete}</div>

        <div className="v-conteneur route" aria-hidden="true">
          <div className="voie">
            <span className="trace" />
            <ol className="jalons-route">
              {etapes.map((e, i) => (
                <li
                  key={e.id}
                  ref={(x) => {
                    jalons.current[i] = x
                  }}
                  data-etat={i === 0 ? 'atteint' : 'avenir'}
                  style={{ ['--i' as string]: i }}
                >
                  <i />
                  <span>{e.geste}</span>
                </li>
              ))}
            </ol>
            <span className="camion">
              <svg viewBox="0 0 120 64">
                <rect x="2" y="6" width="74" height="42" rx="6" fill="#fff" stroke="#0e1a2b" strokeWidth="2.5" />
                <rect x="8" y="30" width="62" height="7" rx="3.5" fill="url(#parcours-sippec)" />
                <path d="M76 18h22l16 16v14H76Z" fill="#0a5195" stroke="#0e1a2b" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M84 23h12l9 10H84Z" fill="#cfe6f2" />
                <g className="roue" style={{ transformOrigin: '26px 50px' }}>
                  <circle cx="26" cy="50" r="9" fill="#0e1a2b" />
                  <circle cx="26" cy="50" r="3.5" fill="#fff" />
                  <path d="M26 42v4" stroke="#fff" strokeWidth="2" />
                </g>
                <g className="roue" style={{ transformOrigin: '96px 50px' }}>
                  <circle cx="96" cy="50" r="9" fill="#0e1a2b" />
                  <circle cx="96" cy="50" r="3.5" fill="#fff" />
                  <path d="M96 42v4" stroke="#fff" strokeWidth="2" />
                </g>
                <defs>
                  <linearGradient id="parcours-sippec" x1="0" x2="1">
                    <stop offset="0" stopColor="#0a5195" />
                    <stop offset="1" stopColor="#178ec8" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </div>
        </div>

        <ol ref={piste} className="piste-parcours">
          {etapes.map((e, i) => (
            <li
              key={e.id}
              ref={(x) => {
                cartes.current[i] = x
              }}
              data-etat={i === 0 ? 'actif' : 'avenir'}
            >
              <article className="etape">
                <div className="photo" data-plan={e.plan ? '1' : '0'}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.image} alt="" loading="lazy" />
                  <span className="rang-etape">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="corps">
                  <p className="geste">{e.geste}</p>
                  <h3>{e.accroche}</h3>
                  <p className="preuve">
                    <b>{e.valeur}</b>
                    <span>{e.legende}</span>
                  </p>
                  <p className="texte">{e.texte}</p>
                  <Link href={e.href} className="v-lien">
                    {e.lien}
                    <span className="fl">
                      <Fleche />
                    </span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
